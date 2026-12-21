import type { MediaProduct, PlaybackOptions } from '../../api/interfaces.js';
import * as Config from '../../config.js';
import { generateGUID } from '../../internal/helpers/generate-guid.js';
import { getIsPostPaywall } from '../../internal/helpers/get-is-post-paywall.js';
import { parseManifest } from '../../internal/helpers/manifest-parser.js';
import { fetchPlaybackInfo } from '../../internal/helpers/playback-info-resolver.js';
import type { PlaybackInfo } from '../../internal/helpers/playback-info-resolver.js';
import {
  cancelQueuedOnendedHandler,
  getAppropriatePlayer,
  getLocalAudioPlayer,
  maybeSwitchPlayerOnEnd,
  predictPlayerType,
  setActivePlayer,
  unloadPreloadedMediaProduct,
} from '../../player/index.js';
import { playerState } from '../../player/state.js';
import * as PlayLog from '../event-tracking/play-log/index.js';
import * as StreamingMetrics from '../event-tracking/streaming-metrics/index.js';
import {
  localPayload,
  sourceKey,
  isLocalSession,
} from '../helpers/local-playback.js';
import { streamingSessionStore } from '../helpers/streaming-session-store.js';
import { credentialsProviderStore, eventSenderStore } from '../index.js';
import { trueTime } from '../true-time.js';

let controller: AbortController | undefined;

export function cancelPendingNext() {
  controller?.abort();
  latestNextCall = undefined;
}

/**
 * Cache the latest next call to assert on it for subsequent load and
 * next calls, to re-use the promise for the same media products.
 */
export let latestNextCall:
  | {
      mediaProduct: MediaProduct | undefined;
      promise: ReturnType<typeof _setNext>;
      sourceKey?: string;
    }
  | undefined;

async function _setNext(
  mediaProduct: MediaProduct | undefined,
  sessionTags: Array<string>,
  { source }: PlaybackOptions,
  signal: AbortSignal,
) {
  if (mediaProduct && !source && !eventSenderStore.hasEventSender()) {
    throw new Error('Playback not allowed without an event sender.');
  }

  cancelQueuedOnendedHandler();

  // If next handler is called with undefined/null as media product, we treat that as an unset.
  if (!mediaProduct) {
    return unloadPreloadedMediaProduct();
  }

  if (source) {
    const player = await getLocalAudioPlayer();
    await player.ready;
    if (signal.aborted) {
      return;
    }
    await unloadPreloadedMediaProduct();
    if (signal.aborted) {
      return;
    }
    if (!playerState.activePlayer) {
      setActivePlayer(player);
    }
    playerState.preloadPlayer = player;
    const payload = localPayload(mediaProduct, source, 0);
    try {
      await player.next(payload);
      if (!signal.aborted) {
        maybeSwitchPlayerOnEnd(player);
      }
    } catch (error) {
      streamingSessionStore.deleteSession(
        payload.streamInfo.streamingSessionId,
      );
      throw error;
    }
    return;
  }

  if (isLocalSession(playerState.preloadedStreamingSessionId)) {
    await unloadPreloadedMediaProduct();
  }
  return preloadCatalogProduct(mediaProduct, sessionTags, signal);
}

async function preloadCatalogProduct(
  mediaProduct: MediaProduct,
  sessionTags: Array<string>,
  signal: AbortSignal,
) {
  const streamingSessionId = generateGUID();

  // For repeat playbacks, we clone the streaming session to a new streaming session id.
  if (
    playerState.preloadedStreamingSessionId &&
    playerState.preloadedMediaProduct?.productId === mediaProduct.productId &&
    streamingSessionStore.hasStartedStreamInfo(
      playerState.preloadedStreamingSessionId,
    )
  ) {
    streamingSessionStore.clone(
      playerState.preloadedStreamingSessionId,
      streamingSessionId,
    );
  }

  const startTimestamp = trueTime.now();

  StreamingMetrics.commit([
    StreamingMetrics.streamingSessionStart({
      sessionTags,
      startReason: 'IMPLICIT',
      streamingSessionId,
      timestamp: startTimestamp,
    }),
  ]).catch(console.error);

  const { clientId, token } =
    await credentialsProviderStore.credentialsProvider.getCredentials();

  const audioAdaptiveBitrateStreaming = Config.get(
    'audioAdaptiveBitrateStreaming',
  );
  const streamingWifiAudioQuality = Config.get('streamingWifiAudioQuality');

  let playbackInfo: PlaybackInfo | undefined;

  if (streamingSessionStore.hasPlaybackInfo(streamingSessionId)) {
    const storedPlaybackInfo =
      streamingSessionStore.getPlaybackInfo(streamingSessionId);

    if (storedPlaybackInfo && storedPlaybackInfo.expires > trueTime.now()) {
      playbackInfo = storedPlaybackInfo;
    }
  }

  if (playbackInfo === undefined) {
    const playerType = predictPlayerType(
      mediaProduct.productType,
      streamingWifiAudioQuality,
    );

    try {
      playbackInfo = await fetchPlaybackInfo({
        accessToken: token,
        audioAdaptiveBitrateStreaming,
        audioQuality: streamingWifiAudioQuality,
        clientId,
        mediaProduct,
        playerType,
        prefetch: false,
        streamingSessionId,
      });

      streamingSessionStore.savePlaybackInfo(streamingSessionId, playbackInfo);
    } catch (e) {
      console.error(
        'Fetching playback info for preloaded item failed. Try again or do a load when playback ends.',
        e,
      );
      throw e;
    }
  }

  const mimeType = playbackInfo.manifestMimeType;

  const preloadPlayer = await getAppropriatePlayer(
    mediaProduct.productType,
    'trackId' in playbackInfo ? playbackInfo.audioQuality : undefined,
    mimeType,
  );

  if (signal.aborted) {
    streamingSessionStore.deleteSession(streamingSessionId);
    return;
  }
  playerState.preloadPlayer = preloadPlayer;
  const streamInfo = parseManifest(playbackInfo);

  streamingSessionStore.saveStreamInfo(
    streamInfo.streamingSessionId,
    streamInfo,
  );

  PlayLog.playbackSession({
    actualAssetPresentation: playbackInfo.assetPresentation,
    actualAudioMode:
      'audioMode' in playbackInfo ? playbackInfo.audioMode : null,
    actualProductId: String(
      'videoId' in playbackInfo ? playbackInfo.videoId : playbackInfo.trackId,
    ),
    actualQuality: streamInfo.quality,
    extras: mediaProduct.extras,
    isPostPaywall: getIsPostPaywall(
      playbackInfo.assetPresentation,
      mediaProduct,
    ),
    playbackSessionId: streamingSessionId,
    productType: PlayLog.mapProductTypeToPlayLogProductType(
      mediaProduct.productType,
    ),
    requestedProductId: mediaProduct.productId,
    sourceId: mediaProduct.sourceId,
    sourceType: mediaProduct.sourceType,
    startAssetPosition: 0,
    startTimestamp,
    streamingSessionId,
  }).catch(console.error);

  StreamingMetrics.commit([
    StreamingMetrics.streamingSessionStart({ streamingSessionId }),
    StreamingMetrics.playbackInfoFetch({ streamingSessionId }),
  ]).catch(console.error);

  const { activePlayer } = playerState;
  /* eslint-disable @typescript-eslint/prefer-optional-chain -- optional chain would make `undefined === undefined` true when both are nullish */
  const samePlayer =
    activePlayer &&
    playerState.preloadPlayer &&
    activePlayer.name === playerState.preloadPlayer.name;
  /* eslint-enable @typescript-eslint/prefer-optional-chain */

  if (samePlayer) {
    await activePlayer.next({
      assetPosition: 0,
      mediaProduct,
      playbackInfo,
      streamInfo,
    });
  } else if (activePlayer) {
    await playerState.preloadPlayer.next({
      assetPosition: 0,
      mediaProduct,
      playbackInfo,
      streamInfo,
    });
  }

  if (!signal.aborted) {
    maybeSwitchPlayerOnEnd(preloadPlayer);
  }
}

/**
 * Tell TIDAL Player to make an implicit transition to the selected media product
 * once the currently active product finishes playing. Can also be used to prepare
 * a media product for playback. Calling with mediaProduct set to undefined triggers
 * an unset of the previously setNext call.
 *
 * @param {MediaProduct | undefined} mediaProduct
 * @param {Array<string>} sessionTags
 */
export function setNext(
  mediaProduct?: MediaProduct,
  sessionTags: Array<string> = [],
  { source }: PlaybackOptions = {},
) {
  /**
   * If next has already been called with the same media product,
   * return that promise instead of fetching playback info and
   * setting up the player again.
   */
  if (
    mediaProduct !== undefined &&
    latestNextCall &&
    latestNextCall.sourceKey === sourceKey(source) &&
    latestNextCall.mediaProduct?.productId === mediaProduct.productId
  ) {
    // Spam protection, return same promise as before
    if (controller && !controller.signal.aborted) {
      return latestNextCall.promise;
    }
  }

  controller?.abort();
  const request = new AbortController();
  controller = request;
  const promise = _setNext(
    mediaProduct,
    sessionTags,
    { source },
    request.signal,
  ).finally(() => {
    request.abort('done');
  });

  latestNextCall = {
    mediaProduct,
    promise,
    sourceKey: sourceKey(source),
  };

  return promise;
}

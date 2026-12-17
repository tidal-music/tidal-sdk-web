import type { PlaybackContext } from '../../api/interfaces.js';

import type { LocalPlaybackInfo, ShakaStreamInfo } from './local-playback.js';
import type { PlaybackInfo } from './playback-info-resolver.js';

type Params = {
  assetPosition: number;
  duration: number;
  playbackInfo: LocalPlaybackInfo | PlaybackInfo;
  streamInfo: ShakaStreamInfo;
};

export const composePlaybackContext = ({
  assetPosition,
  duration,
  playbackInfo,
  streamInfo,
}: Params): PlaybackContext => ({
  actualAssetPresentation:
    'local' in playbackInfo ? 'FULL' : playbackInfo.assetPresentation,
  actualAudioMode: 'audioMode' in playbackInfo ? playbackInfo.audioMode : null,
  actualAudioQuality:
    'audioQuality' in playbackInfo ? playbackInfo.audioQuality : null,
  actualDuration: duration,
  actualProductId: String(
    'videoId' in playbackInfo ? playbackInfo.videoId : playbackInfo.trackId,
  ),
  actualStreamType:
    'streamType' in playbackInfo ? playbackInfo.streamType : null,
  actualVideoQuality:
    'videoQuality' in playbackInfo ? playbackInfo.videoQuality : null,
  assetPosition,
  bandwidth: null,
  bitDepth: streamInfo.bitDepth ?? null,
  codec: streamInfo.codec ?? null,
  playbackSessionId: streamInfo.streamingSessionId,
  previewReason:
    'local' in playbackInfo ? undefined : playbackInfo.previewReason,
  sampleRate: streamInfo.sampleRate ?? null,
});

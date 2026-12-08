import type { MediaProduct } from '../api/interfaces.js';
import { events } from '../event-bus.js';
import { mimeTypes } from '../internal/constants.js';
import type { AudioQuality } from '../internal/types.js';

import type { default as BrowserPlayerType } from './browserPlayer.js';
import type { default as NativePlayerType } from './nativePlayer.js';
import type { default as ShakaPlayerType } from './shakaPlayer.js';
import { playerState } from './state.js';

let endedHandler: EventListenerOrEventListenerObject;

type Player = BrowserPlayerType | NativePlayerType | ShakaPlayerType;

export type PlayerConfig = {
  itemTypes: Array<MediaProduct['productType']>;
  player: 'browser' | 'native' | 'shaka';
  qualities?: Array<AudioQuality>;
};

const defaultPlayerConfig: Array<PlayerConfig> = [
  {
    itemTypes: ['track', 'video'],
    player: 'shaka',
    qualities: ['HIGH', 'LOSSLESS', 'LOW', 'HI_RES_LOSSLESS'],
  },
];
let playerConfig: Array<PlayerConfig> = defaultPlayerConfig;
const players = {
  browser: undefined as BrowserPlayerType | undefined,
  native: undefined as NativePlayerType | undefined,
  shaka: undefined as ShakaPlayerType | undefined,
};

export function setPlayerConfig(allowedPlayers: Array<PlayerConfig>) {
  playerConfig = allowedPlayers;
}

export async function resetAllPlayers() {
  await Promise.all(
    playerConfig.map(pc => {
      const player = players[pc.player];

      if (player) {
        return player.reset();
      }

      return Promise.resolve();
    }),
  );

  playerState.activePlayer = undefined;
  playerState.preloadPlayer = undefined;
}

export function setActivePlayer(player: Player) {
  if (player.name !== 'nativePlayer' && players.native) {
    players.native.abandon();
  }

  playerState.activePlayer = player;
}

async function switchPlayerOnPlaybackEnd(_preloadPlayer: Player) {
  setActivePlayer(_preloadPlayer);

  await Promise.all(
    playerConfig
      .filter(pc => players[pc.player] !== playerState.activePlayer)
      .map(async pc => {
        const otherPlayer = players[pc.player];

        if (otherPlayer) {
          await otherPlayer.reset();
        }

        return Promise.resolve();
      }),
  );

  await playerState.activePlayer?.skipToPreloadedMediaProduct();
  /*
    Force a play even though Player is IDLE.
    I.e. emulate player switch -> implicit transition as explicit internally;
    makes sure not to send NOT_PLAYING event out of Player.
  */
  await playerState.activePlayer?.play();
}

/**
 * Cancels a queued player switch or a queued repeat of same player.
 *
 * @see maybeSwitchPlayerOnEnd
 */
export function cancelQueuedOnendedHandler() {
  events.removeEventListener('ended', endedHandler);
}

export function maybeSwitchPlayerOnEnd(preloadPlayer: Player | undefined) {
  if (!preloadPlayer || preloadPlayer.name === playerState.activePlayer?.name) {
    return;
  }

  endedHandler = () => {
    switchPlayerOnPlaybackEnd(preloadPlayer).then().catch(console.error);
  };
  events.addEventListener('ended', endedHandler, { once: true });
}

export async function getNativePlayer() {
  const { default: NativePlayer } = await import('./nativePlayer.js');

  if (!players.native) {
    players.native = new NativePlayer();
  }

  return players.native;
}

async function getBrowserPlayer() {
  const { default: BrowserPlayer } = await import('./browserPlayer.js');

  if (!players.browser) {
    players.browser = new BrowserPlayer();
  }

  return players.browser;
}

export async function getLocalAudioPlayer() {
  if (
    !playerConfig.some(
      config => config.player === 'shaka' && config.itemTypes.includes('track'),
    )
  ) {
    throw new Error('Local audio requires a configured Shaka track player.');
  }
  return getShakaPlayer();
}

async function getShakaPlayer() {
  const { default: ShakaPlayer } = await import('./shakaPlayer.js');

  if (!players.shaka) {
    players.shaka = new ShakaPlayer();
  }

  return players.shaka;
}

/**
 * Predicts which player type will be used for a given product type and audio quality.
 * This is useful for determining the player before fetching playback info.
 */
export function predictPlayerType(
  productType: 'track' | 'video',
  audioQuality: AudioQuality | undefined,
): 'browser' | 'native' | 'shaka' {
  const appropriatePlayers = playerConfig
    .filter(pc => pc.itemTypes.includes(productType))
    .filter(pc =>
      productType === 'track' && pc.qualities && audioQuality
        ? pc.qualities.includes(audioQuality)
        : true,
    );

  if (appropriatePlayers.length === 0) {
    return 'shaka'; // Default fallback
  }

  return appropriatePlayers[0]!.player;
}

export async function getAppropriatePlayer(
  productType: 'track' | 'video',
  audioQuality: AudioQuality | undefined,
  mimeType: string,
) {
  const appropriatePlayers = playerConfig
    .filter(pc => pc.itemTypes.includes(productType))
    .filter(pc =>
      productType === 'track' && pc.qualities && audioQuality
        ? pc.qualities.includes(audioQuality)
        : true,
    );

  if (appropriatePlayers.length === 0) {
    console.error(
      `No player found to handle audio quality "${String(
        audioQuality,
      )}" for product type "${productType}" in player config: `,
      playerConfig,
    );
  }

  let { player } = appropriatePlayers[0]!;

  // ** Native player doesn't support DASH or HLS, so override to Shaka player.
  if (
    (mimeType === mimeTypes.DASH || mimeType === mimeTypes.HLS) &&
    player === 'native'
  ) {
    player = 'shaka';
  }

  switch (player) {
    case 'browser':
      return getBrowserPlayer();
    case 'native':
      return getNativePlayer();
    case 'shaka':
      return getShakaPlayer();
    default:
      throw new Error('No player found.');
  }
}

/**
 * Unload preloads in all booted players.
 */
export async function unloadPreloadedMediaProduct() {
  await Promise.all(
    playerConfig.map(pc => {
      const player = players[pc.player];

      if (player) {
        return player.unloadPreloadedMediaProduct();
      }

      return Promise.resolve();
    }),
  );
}

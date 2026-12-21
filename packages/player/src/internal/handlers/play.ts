import { events } from '../../event-bus.js';
import { playerState } from '../../player/state.js';
import { isLocalSession } from '../helpers/local-playback.js';
import { trueTime } from '../true-time.js';

/**
 * Start playback of active media product.
 *
 * Playback will start and state transition to PLAYING.
 *
 * If there is no media product previously loaded with
 * the load method, this method will do nothing.
 *
 * @returns {Promise<void>}
 * @see {@link PlaybackStateChange}
 */
export async function play() {
  if (isLocalSession(playerState.activePlayer?.currentStreamingSessionId)) {
    return playerState.activePlayer?.play();
  }
  await trueTime.synchronize();

  const { activePlayer: player } = playerState;

  if (!player) {
    return Promise.reject(new Error('No active player'));
  }

  events.dispatchEvent(new CustomEvent('user-action'));

  return player.play();
}

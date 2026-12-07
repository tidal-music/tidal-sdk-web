import type {
  LocalPlaybackSource,
  MediaProduct,
} from '../../api/interfaces.js';

import { generateGUID } from './generate-guid.js';
import type { StreamInfo } from './manifest-parser.js';

const sourceKeys = new WeakMap<Blob, string>();
const sessions = new Map<string, { key: string; url: string }>();

export const isLocalSession = (id?: string) =>
  id?.startsWith('local:') === true;

function localSourceKey(source: LocalPlaybackSource) {
  let key = sourceKeys.get(source.blob);
  if (!key) {
    key = generateGUID();
    sourceKeys.set(source.blob, key);
  }
  return key + ':' + (source.mimeType ?? source.blob.type);
}

export const sourceKey = (source?: LocalPlaybackSource) =>
  source && localSourceKey(source);

export const sessionSourceKey = (id?: string) =>
  id ? sessions.get(id)?.key : undefined;

export function releaseLocalSession(id: string) {
  const session = sessions.get(id);
  if (session) {
    URL.revokeObjectURL(session.url);
    sessions.delete(id);
  }
}

export type LocalPlaybackInfo = {
  local: true;
  mimeType: string;
  streamingSessionId: string;
  trackId: string;
};

export type ShakaStreamInfo = Pick<
  StreamInfo,
  | 'albumReplayGain'
  | 'bitDepth'
  | 'codec'
  | 'duration'
  | 'sampleRate'
  | 'streamUrl'
  | 'streamingSessionId'
  | 'trackReplayGain'
>;

export function localPayload(
  mediaProduct: MediaProduct,
  source: LocalPlaybackSource,
  assetPosition: number,
) {
  if (mediaProduct.productType !== 'track') {
    throw new Error('A local audio source requires a track.');
  }
  const mimeType = source.mimeType ?? source.blob.type;
  if (!mimeType.startsWith('audio/')) {
    throw new Error('A local audio source requires an audio MIME type.');
  }
  const streamingSessionId = 'local:' + generateGUID();
  const streamUrl = URL.createObjectURL(source.blob);
  sessions.set(streamingSessionId, {
    key: localSourceKey(source),
    url: streamUrl,
  });
  const playbackInfo: LocalPlaybackInfo = {
    local: true,
    mimeType,
    streamingSessionId,
    trackId: mediaProduct.productId,
  };
  const streamInfo: ShakaStreamInfo = { streamUrl, streamingSessionId };
  return { assetPosition, mediaProduct, playbackInfo, streamInfo };
}

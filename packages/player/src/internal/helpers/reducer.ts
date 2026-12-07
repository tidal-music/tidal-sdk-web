import * as Config from '../../config.js';

import { db } from './event-session.js';
import { isLocalSession } from './local-playback.js';

export async function createReducer<P, N extends string>(
  name: N,
  defaultPayload: P,
) {
  if (!Config.get('gatherEvents')) {
    // @ts-expect-error - Not used
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return (newData: Partial<P> & { streamingSessionId: string }) =>
      Promise.resolve(undefined);
  }

  const reduce = async (
    newData: Partial<P> & { streamingSessionId: string },
  ) => {
    try {
      const savedEvent = await db.get<P>({
        name,
        streamingSessionId: newData.streamingSessionId,
      });

      const payload = Object.assign(
        {},
        defaultPayload,
        savedEvent ? savedEvent.payload : {},
        newData,
      ) as P;

      for (const k of Object.keys(newData)) {
        const key = k as keyof Partial<P>;

        if (Array.isArray(newData[key])) {
          payload[key] = [
            ...((defaultPayload[key] as Array<any>) || []),
            ...((savedEvent && (savedEvent.payload[key] as Array<any>)) || []),
            ...((newData[key] as Array<any>) || []),
          ] as P[typeof key];
        }
      }

      await db.put({
        name,
        payload,
        streamingSessionId: newData.streamingSessionId,
      });

      return {
        name,
        payload,
        streamingSessionId: newData.streamingSessionId,
      };
    } catch (e) {
      console.error(e);
    }
  };

  /*
    Serialize invocations. Each call does an async read-merge-write against
    the same stored event, so two calls in flight at the same time would both
    read the stored state before either has written, and the last write would
    silently drop the other call's fields. Chaining every invocation on the
    previous one guarantees the merge sees all earlier writes.
  */
  let lastInvocation: Promise<unknown> = Promise.resolve();

  return (newData: Partial<P> & { streamingSessionId: string }) => {
    if (isLocalSession(newData.streamingSessionId)) {
      return Promise.resolve(undefined);
    }
    // reduce() never rejects (errors are caught and logged inside).
    const invocation = lastInvocation.then(() => reduce(newData));
    lastInvocation = invocation;
    return invocation;
  };
}

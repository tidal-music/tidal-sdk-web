import * as EventProducer from '@tidal-music/event-producer';
import { expect } from 'chai';

import * as Player from '../../index.js';

const track = (productId: string): Player.MediaProduct => ({
  productId,
  productType: 'track',
  sourceId: 'uploads',
  sourceType: 'album',
});

const nextTransition = () =>
  new Promise<string>(resolve =>
    Player.events.addEventListener(
      'media-product-transition',
      event => {
        if (event instanceof CustomEvent) {
          const { mediaProduct } = (event as Player.MediaProductTransition)
            .detail;
          resolve(mediaProduct.productId);
        }
      },
      { once: true },
    ),
  );

describe('local upload playback', () => {
  it('loads a local file directly and releases its URL when reset before play', async () => {
    const blob = await (
      await fetch('/packages/player/test-fixtures/tone.wav')
    ).blob();
    try {
      await Player.load(track('2'), 0, false, {
        source: { blob, mimeType: 'audio/wav', type: 'local' },
      });
      const url = Player.getMediaElement()?.currentSrc;
      if (!url) {
        throw new Error('Missing local source');
      }
      expect(url).to.match(/^blob:/);
      expect((await fetch(url)).ok).to.equal(true);
      await Player.reset();
      const released = await fetch(url).then(
        () => false,
        () => true,
      );
      expect(released).to.equal(true);
    } finally {
      await Player.reset();
    }
  });

  it('plays a local file between catalog tracks and streams its newly ready copy on the following play', async () => {
    const url = new URL(
      '/packages/player/test-fixtures/tone.wav',
      window.location.origin,
    ).href;
    const blob = await (await fetch(url)).blob();
    const source = { blob, mimeType: 'audio/wav', type: 'local' } as const;
    const manifests: Array<string> = [];
    const fetchOriginal = window.fetch;
    const uri =
      'data:application/vnd.tidal.bts;base64,' +
      btoa(JSON.stringify({ urls: [url] }));
    window.fetch = (input, init) => {
      const path = new URL(
        input instanceof Request ? input.url : String(input),
        window.location.origin,
      ).pathname;
      if (path.includes('/trackManifests/')) {
        const id = path.split('/').at(-1);
        if (id) {
          manifests.push(id);
        }
        return Promise.resolve(
          Response.json({
            data: {
              attributes: {
                formats: ['AACLC'],
                trackPresentation: 'FULL',
                uri,
              },
              id,
            },
          }),
        );
      }
      return fetchOriginal(input, init);
    };
    Player.setApiUrl(window.location.origin);
    Player.setCredentialsProvider({
      bus: () => {},
      getCredentials: async () => ({
        clientId: 'test',
        requestedScopes: [],
        token: 'fixture',
      }),
    });
    const sent: Array<string> = [];
    Player.setEventSender({
      ...EventProducer,
      sendEvent(event) {
        sent.push(JSON.stringify(event));
      },
    });
    try {
      await Player.load(track('1'));
      await Player.play();
      await Player.setNext(track('2'), [], { source });
      const entered = nextTransition();
      await Player.seek(2.7);
      expect(await entered).to.equal('2');
      const element = Player.getMediaElement();
      expect(element?.currentSrc).to.match(/^blob:/);
      expect(Player.getPlaybackContext()?.actualDuration).to.be.closeTo(
        3,
        0.05,
      );
      Player.pause();
      expect(element?.paused).to.equal(true);
      await Player.seek(0.5);
      expect(Player.getAssetPosition()).to.be.closeTo(0.5, 0.1);
      await Player.play();
      expect(element?.paused).to.equal(false);
      await Player.setNext(track('2'));
      const exited = nextTransition();
      await Player.seek(2.7);
      expect(await exited).to.equal('2');
      expect(Player.getMediaElement()?.currentSrc).to.equal(url);
      expect(manifests).to.deep.equal(['1', '2']);
      await Player.setNext(track('1'), [], { source });
      await Player.load(track('1'));
      expect(Player.getMediaElement()?.currentSrc).to.equal(url);
      expect(manifests).to.deep.equal(['1', '2', '1']);
      expect(sent.join(' ')).not.to.include('local:');
    } finally {
      await Player.reset();
      window.fetch = fetchOriginal;
    }
  });
});

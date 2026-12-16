import { findTopHit } from './find-top-hit.js';

it('matches a top hit by both type and ID', () => {
  const artist = { id: '42', type: 'artists' };
  const otherTrack = { id: '7', type: 'tracks' };
  const track = { id: '42', type: 'tracks' };
  const hit = { id: '42', type: 'tracks' };

  expect(findTopHit([artist, otherTrack, track], hit)).toBe(track);
});

it('skips a top hit when only a different type has the requested ID', () => {
  const artist = { id: '42', type: 'artists' };

  expect(findTopHit([artist], { id: '42', type: 'tracks' })).toBeUndefined();
});

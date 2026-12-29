import test from 'node:test';
import assert from 'node:assert/strict';
import { newCard, preview, review, model } from '../src/fsrs-adapter.js';

test('uses the official FSRS-7 model', () => {
  assert.equal(model, 'FSRS-7');
});

test('creates a valid new card and previews all four grades', async () => {
  const now = new Date('2026-01-01T12:00:00.000Z');
  const card = await newCard(now);
  assert.ok(card.due instanceof Date);
  const options = await preview(card, now);
  assert.equal(options.length, 4);
  assert.deepEqual(options.map(x => x.grade), [1, 2, 3, 4]);
  assert.ok(options.every(x => x.due instanceof Date && x.due > now));
});

test('review returns a new scheduled card and a review log without mutating input', async () => {
  const now = new Date('2026-01-01T12:00:00.000Z');
  const card = await newCard(now);
  const originalDue = card.due.getTime();
  const result = await review(card, 3, now);
  assert.ok(result.card.due instanceof Date);
  assert.ok(result.card.due > now);
  assert.ok(result.revlog);
  assert.equal(card.due.getTime(), originalDue);
  assert.equal(result.card.reps, 1);
});

test('rejects invalid ratings', async () => {
  const now = new Date('2026-01-01T12:00:00.000Z');
  const card = await newCard(now);
  await assert.rejects(() => review(card, 5, now), RangeError);
});

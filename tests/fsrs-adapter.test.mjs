import test from 'node:test';
import assert from 'node:assert/strict';
import { newCard, preview, review, model } from '../src/fsrs-adapter.js';

test('uses the official FSRS-7 model', () => {
  assert.equal(model, 'FSRS-7');
});

test('creates a valid new card and previews all four grades', async () => {
  const now = new Date('2026-01-01T12:00:00.000Z');
  const card = await newCard(now);
  assert.ok(card.dueAt instanceof Date);
  const options = await preview(card, now);
  assert.equal(options.length, 4);
  assert.deepEqual(options.map(x => x.grade), [1, 2, 3, 4]);
  assert.ok(options.every(x => x.dueAt instanceof Date && x.dueAt > now));
});

test('review returns a new scheduled card and a review log without mutating input', async () => {
  const now = new Date('2026-01-01T12:00:00.000Z');
  const card = await newCard(now);
  const originalDue = card.dueAt.getTime();
  const result = await review(card, 3, now);
  assert.ok(result.card.dueAt instanceof Date);
  assert.ok(result.card.dueAt > now);
  assert.ok(result.revlog);
  assert.equal(card.dueAt.getTime(), originalDue);
  assert.equal(result.card.reps, 1);
});

test('rejects invalid ratings', async () => {
  const now = new Date('2026-01-01T12:00:00.000Z');
  const card = await newCard(now);
  await assert.rejects(() => review(card, 5, now), RangeError);
});

test('serialised review cards can be restored and reviewed again', async () => {
  const firstNow = new Date('2026-01-01T12:00:00.000Z');
  const card = await newCard(firstNow);
  const firstReview = await review(card, 3, firstNow);
  const restored = JSON.parse(JSON.stringify(firstReview.card));
  const secondNow = new Date(firstReview.card.dueAt.getTime() + 1000);
  const nextOptions = await preview(restored, secondNow);
  assert.equal(nextOptions.length, 4);
  assert.ok(nextOptions.every(option => option.dueAt instanceof Date));
  const secondReview = await review(restored, 3, secondNow);
  assert.equal(secondReview.card.reps, 2);
  assert.ok(secondReview.revlog);
});

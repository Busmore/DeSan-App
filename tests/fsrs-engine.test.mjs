import test from 'node:test';
import assert from 'node:assert/strict';
import { newCard, preview, review, model } from '../src/fsrs-adapter.js';

test('FSRS-7 creates a valid new card and previews four ratings', async () => {
  const now = new Date('2026-12-29T12:00:00.000Z');
  const card = await newCard(now);
  assert.equal(model, 'FSRS-7');
  assert.ok(card.dueAt instanceof Date);
  assert.equal(card.reps, 0);
  const choices = await preview(card, now);
  assert.equal(choices.length, 4);
  assert.deepEqual(choices.map(x => x.grade), [1, 2, 3, 4]);
  for (const choice of choices) {
    assert.ok(choice.dueAt instanceof Date);
    assert.ok(Number.isFinite(choice.dueAt.getTime()));
    assert.ok(choice.dueAt.getTime() >= now.getTime());
  }
});

test('each user rating produces a new card and a review log without mutating input', async () => {
  const now = new Date('2026-12-29T12:00:00.000Z');
  for (const rating of [1, 2, 3, 4]) {
    const card = await newCard(now);
    const result = await review(card, rating, now);
    assert.notEqual(result.card, card);
    assert.equal(result.card.reps, 1);
    assert.ok(result.card.dueAt instanceof Date);
    assert.ok(result.revlog);
    assert.equal(card.reps, 0);
  }
});

test('invalid ratings are rejected', async () => {
  const card = await newCard(new Date('2026-12-29T12:00:00.000Z'));
  await assert.rejects(() => review(card, 0), RangeError);
  await assert.rejects(() => review(card, 5), RangeError);
});

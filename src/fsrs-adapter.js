import { DefaultScheduler, Rating } from 'ts-fsrs';

const RATING_MAP = Object.freeze({
  1: Rating.Again,
  2: Rating.Hard,
  3: Rating.Good,
  4: Rating.Easy
});

let schedulerPromise;

export function getScheduler() {
  if (!schedulerPromise) {
    schedulerPromise = DefaultScheduler({
      version: 'FSRS-7',
      desiredRetention: 0.90,
      enableShortTerm: true,
      learningSteps: ['1m', '10m'],
      relearningSteps: ['10m'],
      enableFuzz: false,
      maximumInterval: 36500
    });
  }
  return schedulerPromise;
}

function hydrateCard(card) {
  if (!card || typeof card !== 'object') {
    throw new TypeError('Se necesita una tarjeta FSRS válida.');
  }
  return {
    ...card,
    dueAt: card.dueAt instanceof Date ? card.dueAt : new Date(card.dueAt),
    lastReviewAt: card.lastReviewAt
      ? (card.lastReviewAt instanceof Date ? card.lastReviewAt : new Date(card.lastReviewAt))
      : null
  };
}

export async function newCard(now = new Date()) {
  const scheduler = await getScheduler();
  return scheduler.newCard({ now: new Date(now) });
}

export async function preview(card, now = new Date()) {
  const scheduler = await getScheduler();
  return Array.from(scheduler.preview({
    card: hydrateCard(card),
    now: new Date(now)
  })).map(item => ({
    grade: item.grade,
    dueAt: item.card.dueAt,
    scheduledDays: item.card.scheduledDays,
    card: item.card
  }));
}

export async function review(card, rating, now = new Date()) {
  const grade = RATING_MAP[rating];
  if (!grade) throw new RangeError('La valoración debe estar entre 1 y 4.');
  const scheduler = await getScheduler();
  const result = scheduler.review({
    card: hydrateCard(card),
    grade,
    now: new Date(now)
  });
  return {
    card: result.card,
    revlog: result.revlog
  };
}

export const ratings = Object.freeze({ Again: 1, Hard: 2, Good: 3, Easy: 4 });
export const model = 'FSRS-7';

if (typeof window !== 'undefined') {
  window.DeSanFSRS = Object.freeze({ newCard, preview, review, ratings, model });
}

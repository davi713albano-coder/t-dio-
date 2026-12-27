import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_DAILY_STARS,
  MIN_DAILY_STARS,
  formatWelcomeMessage,
  getMemberInitials,
  getNextLetterIndex,
  rollDailyStars,
  sanitizeMemberName,
} from './leahLogic';

test('sanitizeMemberName trims, collapses spaces, limits length and falls back', () => {
  assert.equal(sanitizeMemberName('   Bia   Souza  ', 'Marina'), 'Bia Souza');
  assert.equal(sanitizeMemberName('   ', 'Marina'), 'Marina');
  assert.equal(sanitizeMemberName('A'.repeat(50), 'Marina').length, 32);
});

test('formatWelcomeMessage replaces {user}, {guild} and {total}', () => {
  const msg = formatWelcomeMessage(
    'Oi, {user}! Bem-vindo ao {guild}. Somos {total}!',
    'Caio',
    'Cantinho',
    148
  );
  assert.equal(msg, 'Oi, Caio! Bem-vindo ao Cantinho. Somos 148!');
});

test('rollDailyStars stays strictly within 100..1000 inclusive', () => {
  assert.equal(rollDailyStars(0), MIN_DAILY_STARS);
  assert.equal(rollDailyStars(0.999999), MAX_DAILY_STARS);
  assert.equal(rollDailyStars(1), MAX_DAILY_STARS);
  assert.equal(rollDailyStars(-0.5), MIN_DAILY_STARS);
  const mid = rollDailyStars(0.5);
  assert.ok(mid >= MIN_DAILY_STARS && mid <= MAX_DAILY_STARS);
});

test('getNextLetterIndex wraps around cleanly', () => {
  assert.equal(getNextLetterIndex(0, 3), 1);
  assert.equal(getNextLetterIndex(2, 3), 0);
  assert.equal(getNextLetterIndex(0, 0), 0);
});

test('getMemberInitials extracts 1 or 2 uppercase letters', () => {
  assert.equal(getMemberInitials('Bia'), 'BI');
  assert.equal(getMemberInitials('Ana Clara'), 'AC');
  assert.equal(getMemberInitials('   '), 'V');
});

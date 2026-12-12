import test from 'node:test';
import assert from 'node:assert/strict';
import { createTimer, updateTimer, startTimer, pauseTimer, formatTime, isWarning } from '../model.mjs';

test('timer validates the custom duration bounds', () => {
  for (const duration of [0, -1, 6000, 0.1, NaN, Infinity, '60']) assert.throws(() => createTimer(duration), RangeError);
  assert.equal(createTimer(5999).duration, 5_999_000);
});
test('a late callback is computed from deadline without accumulating drift', () => {
  let timer = startTimer(createTimer(60), 21_500);
  timer = updateTimer(timer, 34_000);
  assert.equal(timer.remaining, 47_500);
  timer = updateTimer(timer, 100_000);
  assert.equal(timer.remaining, 0);
  assert.equal(timer.phase, 'finished');
});
test('pause holds fixed and resume carries fractional seconds over', () => {
  let timer = startTimer(createTimer(2), 500);
  timer = pauseTimer(timer, 1150);
  assert.equal(timer.remaining, 1350);
  assert.equal(updateTimer(timer, 9_000), timer);
  timer = startTimer(timer, 8_000);
  assert.equal(timer.end, 9_350);
  assert.equal(updateTimer(timer, 9_350).phase, 'finished');
});
test('warning thresholds and finished restart', () => {
  let timer = startTimer(createTimer(60), 0);
  assert.equal(isWarning(updateTimer(timer, 44_999)), false);
  assert.equal(isWarning(updateTimer(timer, 45_000)), true);
  assert.equal(isWarning(updateTimer(timer, 60_000)), false);
  timer = startTimer(updateTimer(timer, 61_000), 81_000);
  assert.equal(timer.end, 141_000);
  assert.equal(isWarning(updateTimer(startTimer(createTimer(4), 0), 2_000)), true);
});
test('clock rounds remaining seconds up until completion', () => {
  assert.equal(formatTime(1), '00:01');
  assert.equal(formatTime(0), '00:00');
  assert.equal(formatTime(60_001), '01:01');
  assert.equal(formatTime(5_999_000), '99:59');
});

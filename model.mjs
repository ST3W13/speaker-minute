export const MAX_SECONDS = 5999;
export const createTimer = seconds => {
  if (!Number.isInteger(seconds) || seconds < 1 || seconds > MAX_SECONDS) throw new RangeError('Choose 1 second to 99 minutes and 59 seconds.');
  return { duration: seconds * 1000, remaining: seconds * 1000, end: null, phase: 'ready' };
};
export function updateTimer(timer, now) {
  if (timer.phase !== 'running') return timer;
  const remaining = Math.max(0, timer.end - now);
  return remaining === 0 ? { ...timer, remaining, end: null, phase: 'finished' } : { ...timer, remaining };
}
export function startTimer(timer, now) {
  if (timer.phase === 'running') return updateTimer(timer, now);
  const remaining = timer.phase === 'finished' ? timer.duration : timer.remaining;
  return { ...timer, remaining, end: now + remaining, phase: 'running' };
}
export function pauseTimer(timer, now) {
  const current = updateTimer(timer, now);
  return current.phase === 'running' ? { ...current, end: null, phase: 'paused' } : current;
}
export function formatTime(ms) {
  const seconds = Math.ceil(Math.max(0, ms) / 1000);
  return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
}
export function isWarning(timer) {
  return timer.phase === 'running' && timer.remaining > 0 && timer.remaining <= Math.min(15000, timer.duration / 2);
}

import { createTimer, updateTimer, startTimer, pauseTimer, formatTime, isWarning } from './model.mjs';

const get = id => document.getElementById(id);
const presets = [...document.querySelectorAll('[data-seconds]')];
const variants = {
  ready: ['Ready', 'Start'], running: ['Speaking time', 'Pause'],
  warning: ['Wrap up soon', 'Pause'], paused: ['Paused', 'Resume'], finished: ['Time is up', 'Start again']
};
let timer = createTimer(60);
let interval;
let state = '';
function render() {
  const formatted = formatTime(timer.remaining);
  if (get('clock').textContent !== formatted) get('clock').textContent = formatted;
  const next = isWarning(timer) ? 'warning' : timer.phase;
  const progress = get('progress');
  progress.max = timer.duration;
  progress.value = timer.remaining;
  if (state !== next) {
    get('display').dataset.state = next;
    get('state-label').textContent = variants[next][0];
    get('start').textContent = variants[next][1];
    get('speech-status').textContent = variants[next][0];
    state = next;
  }
}
function tick() {
  timer = updateTimer(timer, performance.now());
  render();
  if (timer.phase !== 'running') { clearInterval(interval); interval = undefined; }
}
function choose(seconds) {
  timer = createTimer(seconds);
  presets.forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.seconds) === seconds));
  get('minutes').value = Math.floor(seconds / 60);
  get('seconds').value = seconds % 60;
  get('time-error').textContent = '';
  tick();
}
for (const button of presets) button.addEventListener('click', () => choose(Number(button.dataset.seconds)));
get('custom').addEventListener('submit', event => {
  event.preventDefault();
  try { choose(get('minutes').valueAsNumber * 60 + get('seconds').valueAsNumber); }
  catch (error) { get('time-error').textContent = error.message; }
});
get('start').addEventListener('click', () => {
  const now = performance.now();
  if (timer.phase === 'running') timer = pauseTimer(timer, now);
  else {
    timer = startTimer(timer, now);
    interval ??= setInterval(tick, 100);
  }
  tick();
});
get('reset').addEventListener('click', () => choose(timer.duration / 1000));
document.addEventListener('visibilitychange', tick);
window.addEventListener('pageshow', tick);
render();

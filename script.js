const SAMPLE_TEXTS = [
"The quick brown fox jumps over the lazy dog.",
"Typing quickly is a skill that improves with practice and patience.",
"Write code, run tests, fix bugs, repeat — that's how features get built.",
"Good UI shows the user what to do next and removes friction.",
"Small changes, repeated daily, compound into big improvements over time."
];
const targetTextEl = document.getElementById('targetText');
const inputEl = document.getElementById('typingInput');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const wordCountEl = document.getElementById('wordCount');
const wpmEl = document.getElementById('wpm');
const accuracyEl = document.getElementById('accuracy');
const elapsedEl = document.getElementById('elapsed');
const restartBtn = document.getElementById('restartBtn');
const newTextBtn = document.getElementById('newTextBtn');

let targetText = '';
let started = false;
let finished = false;
let startTime = null;
let endTime = null;
let raf = null;

function randomText() {
return SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)];
}


function setTarget(text) {
targetText = text;
targetTextEl.textContent = text;
wordCountEl.textContent = text.trim().split(/\s+/).length;
}


function formatTime(ms) {
const totalSec = Math.floor(ms / 1000);
const min = Math.floor(totalSec / 60);
const sec = totalSec % 60;
const milli = Math.floor(ms % 1000);
return `${min}:${String(sec).padStart(2, '0')}.${String(milli).padStart(3, '0')}`;
}

function calcWPM(ms) {
const words = targetText.trim().split(/\s+/).length;
const minutes = ms / 60000;
return Math.round(words / minutes);
}


function updateElapsed() {
if (started && !finished && startTime) {
const now = performance.now();
elapsedEl.textContent = formatTime(now - startTime);
raf = requestAnimationFrame(updateElapsed);
}
}


function reset(newRandom = false) {
cancelAnimationFrame(raf);
started = false;
finished = false;
startTime = null;
endTime = null;
inputEl.value = '';
wpmEl.textContent = '—';
accuracyEl.textContent = '—';
elapsedEl.textContent = '0:00.000';
progressBar.style.width = '0%';
progressText.textContent = '0% complete';
setTarget(newRandom ? randomText() : targetText);
inputEl.focus();
}

function calcWPM(ms) {
const words = targetText.trim().split(/\s+/).length;
const minutes = ms / 60000;
return Math.round(words / minutes);
}


function updateElapsed() {
if (started && !finished && startTime) {
const now = performance.now();
elapsedEl.textContent = formatTime(now - startTime);
raf = requestAnimationFrame(updateElapsed);
}
}


inputEl.addEventListener('input', (e) => {
const val = e.target.value;
if (!started && val.length > 0) {
started = true;
startTime = performance.now();
requestAnimationFrame(updateElapsed);
}


let correct = 0;
for (let i = 0; i < Math.min(val.length, targetText.length); i++) {
if (val[i] === targetText[i]) correct++;
}
const accuracy = Math.round((correct / Math.max(val.length, 1)) * 100);
accuracyEl.textContent = val.length ? `${accuracy}%` : '—';


const progress = Math.min((val.length / targetText.length) * 100, 100);
progressBar.style.width = `${progress}%`;
progressText.textContent = `${Math.round(progress)}% complete`;


if (val === targetText) {
finished = true;
endTime = performance.now();
cancelAnimationFrame(raf);
const elapsed = endTime - startTime;
elapsedEl.textContent = formatTime(elapsed);
wpmEl.textContent = calcWPM(elapsed);
}
});


inputEl.addEventListener('paste', (e) => e.preventDefault());
restartBtn.addEventListener('click', () => reset(false));
newTextBtn.addEventListener('click', () => reset(true));


setTarget(randomText());
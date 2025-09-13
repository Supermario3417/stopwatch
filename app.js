// Stopwatch state variables
let stopwatch;
let isRunning = false;
let isPaused = false;
let startTime = 0;
let elapsedTime = 0;
let lapTimes = [];
let lapNumber = 1;

// DOM elements
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resumeBtn = document.getElementById('resumeBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const liveTimer = document.getElementById('liveTimer');
const lapsList = document.getElementById('lapsList');
const lapsHeading = document.querySelector('.laps-heading');

// Helper to format the time
function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((milliseconds % 1000) / 10);

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
}

// Update the display every 10 milliseconds
function updateDisplay() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    liveTimer.textContent = formatTime(elapsedTime);
}

// Start button logic
function startStopwatch() {
    if (!isRunning) {
        isRunning = true;
        isPaused = false;
        
        // Adjust start time to account for any paused time
        startTime = Date.now() - elapsedTime;

        stopwatch = setInterval(updateDisplay, 10);

        startBtn.classList.add('hidden');
        resumeBtn.classList.add('hidden');
        pauseBtn.classList.remove('hidden');
        lapBtn.classList.remove('hidden');
        resetBtn.disabled = false;
    }
}

// Pause button logic
function pauseStopwatch() {
    if (isRunning) {
        clearInterval(stopwatch);
        isRunning = false;
        isPaused = true;

        pauseBtn.classList.add('hidden');
        resumeBtn.classList.remove('hidden');
        lapBtn.classList.add('hidden');
    }
}

// Resume button logic
function resumeStopwatch() {
    if (isPaused) {
        startStopwatch();
    }
}

// Reset button logic
function resetStopwatch() {
    clearInterval(stopwatch);
    isRunning = false;
    isPaused = false;
    elapsedTime = 0;
    lapTimes = [];
    lapNumber = 1;

    liveTimer.textContent = '00:00:00.00';
    lapsList.innerHTML = '';
    lapsHeading.classList.add('hidden');

    startBtn.classList.remove('hidden');
    pauseBtn.classList.add('hidden');
    resumeBtn.classList.add('hidden');
    lapBtn.classList.add('hidden');
    resetBtn.disabled = true;
}

// Lap button logic
function recordLap() {
    if (isRunning) {
        const lapTime = formatTime(elapsedTime);
        const lapItem = document.createElement('li');
        lapItem.textContent = `Lap ${lapNumber}: ${lapTime}`;
        lapsList.prepend(lapItem);
        
        lapsHeading.classList.remove('hidden');
        lapNumber++;
    }
}

// Event Listeners
startBtn.addEventListener('click', startStopwatch);
pauseBtn.addEventListener('click', pauseStopwatch);
resumeBtn.addEventListener('click', resumeStopwatch);
resetBtn.addEventListener('click', resetStopwatch);
lapBtn.addEventListener('click', recordLap);
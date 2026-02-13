
const WORK_TIME = 25 * 60;
const SHORT_BREAK = 5 * 60;
const LONG_BREAK = 15 * 60;

let timeLeft = WORK_TIME;
let timerInterval = null;
let currentMode = "Work";
let cycleCount = 0;
let completedSessions = parseInt(localStorage.getItem("sessions")) || 0;
document.getElementById("sessionCount").innerText = completedSessions;

function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").innerText =
        (minutes < 10 ? "0" : "") + minutes + ":" +
        (seconds < 10 ? "0" : "") + seconds;

    updateProgress();
}

function updateProgress() {
    let totalTime =
        currentMode === "Work" ? WORK_TIME :
        currentMode === "Short Break" ? SHORT_BREAK :
        LONG_BREAK;

    let progressPercent = ((totalTime - timeLeft) / totalTime) * 360;
    document.getElementById("progress").style.background =
        `conic-gradient(#22c55e ${progressPercent}deg, #334155 ${progressPercent}deg)`;
}

function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            switchMode();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    currentMode = "Work";
    timeLeft = WORK_TIME;
    document.getElementById("mode").innerText = currentMode;
    updateDisplay();
}

function skipSession() {
    clearInterval(timerInterval);
    timerInterval = null;
    switchMode();
}

function switchMode() {
    if (currentMode === "Work") {
        cycleCount++;
        completedSessions++;
        localStorage.setItem("sessions", completedSessions);
        document.getElementById("sessionCount").innerText = completedSessions;

        if (cycleCount % 4 === 0) {
            currentMode = "Long Break";
            timeLeft = LONG_BREAK;
        } else {
            currentMode = "Short Break";
            timeLeft = SHORT_BREAK;
        }
    } else {
        currentMode = "Work";
        timeLeft = WORK_TIME;
    }

    document.getElementById("mode").innerText = currentMode;
    updateDisplay();
}

updateDisplay();
function newSession() {
    clearInterval(timerInterval);
    timerInterval = null;

    // Reset internal variables
    cycleCount = 0;
    completedSessions = 0;
    currentMode = "Work";
    timeLeft = WORK_TIME;

    // Clear storage completely
    localStorage.clear();

    // Update UI
    document.getElementById("mode").innerText = currentMode;
    document.getElementById("sessionCount").innerText = completedSessions;

    updateDisplay();
}

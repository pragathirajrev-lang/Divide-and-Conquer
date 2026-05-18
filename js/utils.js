const State = {
    array: [],
    speed: 50, // matches the default value of the speed slider (1-100)
    isPaused: false,
    isStopped: false,
    isExecuting: false,
    mode: 'play', // play, step
    currentAlgo: 'merge', // merge, quick, binary
    
    // Stats
    comparisons: 0,
    operations: 0, // Swaps or Merges
    recursiveCalls: 0,
    maxDepth: 0,
    startTime: 0,
    
    resolvePause: null,
};

// Reset State for new run
function resetState() {
    State.isPaused = false;
    State.isStopped = false;
    State.mode = 'play';
    State.comparisons = 0;
    State.operations = 0;
    State.recursiveCalls = 0;
    State.maxDepth = 0;
    State.startTime = performance.now();
    if (State.resolvePause) {
        State.resolvePause();
        State.resolvePause = null;
    }
    updateStatsUI();
}

// Helper: Sleep function for animations that respects Play/Pause/Step
async function sleep() {
    if (State.isStopped) throw new Error("Stopped by user");
    
    if (State.mode === 'step') {
        State.isPaused = true;
    }
    
    while (State.isPaused) {
        await new Promise(r => State.resolvePause = r);
        if (State.isStopped) throw new Error("Stopped by user");
    }
    
    // Convert speed slider (1-100) to actual delay (1000ms down to 10ms)
    // Formula: inverted and scaled
    const delay = 1010 - (State.speed * 10);
    await new Promise(r => setTimeout(r, Math.max(delay, 5))); // min 5ms
}

function pauseAlgo() {
    State.isPaused = true;
    State.mode = 'play'; // So when resumed, it plays normally
}

function resumeAlgo() {
    State.isPaused = false;
    State.mode = 'play';
    if (State.resolvePause) State.resolvePause();
}

function stepAlgo() {
    State.isPaused = false;
    State.mode = 'step';
    if (State.resolvePause) State.resolvePause();
}

function stopAlgo() {
    State.isStopped = true;
    State.isPaused = false;
    State.isExecuting = false;
    if (State.resolvePause) State.resolvePause();
}

// Generate Random Array
function generateRandomArray(size = 10, min = 10, max = 100) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return arr;
}

// Update UI stats
function updateStatsUI() {
    document.getElementById('stat-comparisons').innerText = State.comparisons;
    document.getElementById('stat-swaps').innerText = State.operations;
    document.getElementById('stat-calls').innerText = State.recursiveCalls;
    document.getElementById('stat-depth').innerText = State.maxDepth;
}

// UI Manipulation Helpers

// 1. Array Visualization
function renderArray(arr, containerId = 'array-container') {
    const container = document.getElementById(containerId);
    container.innerHTML = ''; // clear
    
    // Calculate max to scale height (assume max is 100 for now or find it)
    const maxVal = Math.max(...arr, 100);
    
    arr.forEach((val, idx) => {
        const bar = document.createElement('div');
        bar.classList.add('array-bar');
        bar.style.height = `${(val / maxVal) * 100}%`;
        // Flex width based on container to fit perfectly if many elements
        bar.style.flex = '1';
        bar.id = `${containerId}-bar-${idx}`;
        bar.innerText = val;
        
        // Show values only if fewer than 20 elements for cleanliness
        if (arr.length <= 20) {
            bar.classList.add('show-val');
        }
        
        container.appendChild(bar);
    });
}

function updateBar(idx, val, stateClass = null, containerId = 'array-container') {
    const bar = document.getElementById(`${containerId}-bar-${idx}`);
    if (!bar) return;
    
    const container = document.getElementById(containerId);
    // Find max height from all bars roughly (or pass it in). Let's assume bars store max in parent's dataset.
    // Simpler: use a known max or just get max from state.
    const maxVal = Math.max(...State.array, 100);
    
    bar.style.height = `${(val / maxVal) * 100}%`;
    bar.innerText = val;
    
    // Clear old state classes
    bar.classList.remove('compare', 'swap', 'sorted');
    if (stateClass) {
        bar.classList.add(stateClass);
    }
}

function setBarsClass(indices, stateClass, containerId = 'array-container') {
    indices.forEach(idx => {
        const bar = document.getElementById(`${containerId}-bar-${idx}`);
        if (bar) {
            // Remove previous semantic classes
            bar.classList.remove('compare', 'swap', 'sorted');
            if (stateClass) bar.classList.add(stateClass);
        }
    });
}

function clearAllBarsClass(containerId = 'array-container') {
    const bars = document.querySelectorAll(`#${containerId} .array-bar`);
    bars.forEach(bar => {
        bar.classList.remove('compare', 'swap', 'sorted');
    });
}

// 2. Code Synchronization
function renderCode(codeString) {
    const codeDisplay = document.getElementById('code-display');
    // Split by lines and wrap in spans
    const lines = codeString.trim().split('\n');
    codeDisplay.innerHTML = '';
    lines.forEach((line, idx) => {
        const span = document.createElement('span');
        span.className = 'code-line';
        span.id = `code-line-${idx}`;
        span.textContent = line;
        codeDisplay.appendChild(span);
        // Add a newline for pre formatting
        codeDisplay.appendChild(document.createTextNode('\n'));
    });
}

function highlightLine(lineNum) {
    // Clear all
    const lines = document.querySelectorAll('.code-line');
    lines.forEach(line => line.classList.remove('active'));
    
    if (lineNum !== null && lineNum >= 0) {
        const targetLine = document.getElementById(`code-line-${lineNum}`);
        if (targetLine) {
            targetLine.classList.add('active');
            // Scroll to it
            targetLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// 3. Theory Content
function renderTheory(title, desc, time, space) {
    document.getElementById('theory-title').innerText = title;
    document.getElementById('theory-desc').innerHTML = desc;
    document.getElementById('theory-time').innerHTML = time;
    document.getElementById('theory-space').innerHTML = space;
}

// 4. Recursion Tree & Call Stack
function renderRecursionTree(nodeId, text, parentId = null) {
    const treeContainer = document.getElementById('recursion-tree');
    // For simplicity, we just append nodes in a flex column. A real tree requires complex SVG/canvas.
    // Let's use a simpler flex layout with indentation or just a list for the "Tree" panel.
    const node = document.createElement('div');
    node.className = 'tree-node active';
    node.id = `tree-node-${nodeId}`;
    node.innerText = text;
    
    treeContainer.appendChild(node);
    // Auto scroll to bottom
    treeContainer.scrollTop = treeContainer.scrollHeight;
}

function clearRecursionTree() {
    document.getElementById('recursion-tree').innerHTML = '';
    document.getElementById('call-stack').innerHTML = '';
}

function pushCallStack(text) {
    const stack = document.getElementById('call-stack');
    const item = document.createElement('div');
    item.className = 'stack-item';
    item.innerText = text;
    // Insert at top
    stack.prepend(item);
}

function popCallStack() {
    const stack = document.getElementById('call-stack');
    if (stack.firstChild) {
        stack.removeChild(stack.firstChild);
    }
}

// 5. Messages & Execution Log
function setStatusMessage(msg) {
    // Keep the tiny badge updated
    const badge = document.getElementById('status-message');
    if(badge && !msg.includes("Completed") && !msg.includes("Stopped")) {
        badge.innerText = "Running...";
    } else if (badge) {
        badge.innerText = msg;
    }
    
    // Append to detailed log
    const logBox = document.getElementById('execution-log');
    if (logBox) {
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.innerText = msg;
        logBox.appendChild(entry);
        
        // Auto-scroll to the bottom so newest messages are visible
        logBox.scrollTop = logBox.scrollHeight;
    }
}

function clearLog() {
    const logBox = document.getElementById('execution-log');
    if (logBox) {
        logBox.innerHTML = '<div class="log-entry">Waiting for execution to start...</div>';
    }
}

// 6. Summary Modal
function showSummaryModal(algoName) {
    const timeTaken = (performance.now() - State.startTime).toFixed(2);
    document.getElementById('sum-algo').innerText = algoName;
    document.getElementById('sum-time').innerText = timeTaken;
    document.getElementById('sum-comp').innerText = State.comparisons;
    document.getElementById('sum-ops').innerText = State.operations;
    
    document.getElementById('summary-modal').classList.remove('hidden');
}

document.getElementById('close-modal-btn').addEventListener('click', () => {
    document.getElementById('summary-modal').classList.add('hidden');
});

// Particles.js Init
if (window.particlesJS) {
    particlesJS('particles-js', {
        particles: {
            number: { value: 80 },
            color: { value: '#3b82f6' },
            shape: { type: 'circle' },
            opacity: { value: 0.5 },
            size: { value: 3 },
            line_linked: { enable: true, distance: 150, color: '#3b82f6', opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2 }
        },
        interactivity: {
            events: { onhover: { enable: true, mode: 'repulse' } }
        }
    });
}

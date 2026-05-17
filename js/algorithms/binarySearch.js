const BinarySearchData = {
    title: "Binary Search",
    theoryTitle: "Binary Search Algorithm",
    theoryDesc: "Binary Search is a divide and conquer algorithm that finds the position of a target value within a sorted array. <strong>Divide:</strong> Compare target with middle element. <strong>Conquer:</strong> If not equal, eliminate half of the array. <strong>Combine:</strong> Done iteratively or recursively until found.",
    theoryTime: "O(log n) - Best, Average, Worst",
    theorySpace: "O(1) Iterative, O(log n) Recursive",
    code: `async function binarySearch(arr, low, high, target) {
    if (low > high) return -1;
    
    let mid = Math.floor((low + high) / 2);
    
    if (arr[mid] === target) {
        return mid;
    }
    
    if (arr[mid] > target) {
        return await binarySearch(arr, low, mid - 1, target);
    }
    
    return await binarySearch(arr, mid + 1, high, target);
}`
};

let bsNodeId = 0;

async function runBinarySearch() {
    bsNodeId = 0;
    renderCode(BinarySearchData.code);
    renderTheory(BinarySearchData.theoryTitle, BinarySearchData.theoryDesc, BinarySearchData.theoryTime, BinarySearchData.theorySpace);
    clearRecursionTree();
    document.getElementById('current-algo-title').innerText = "Binary Search Visualization";
    
    // Binary search requires a sorted array. Sort it instantly.
    State.array.sort((a, b) => a - b);
    renderArray(State.array);
    
    // Read target from input
    let target = parseInt(document.getElementById('target-input').value);
    
    // If the user left it blank or typed gibberish, pick a random target from the array
    if (isNaN(target)) {
        const targetIdx = Math.floor(Math.random() * State.array.length);
        target = State.array[targetIdx];
        document.getElementById('target-input').value = target; // Show the user what we picked
    }
    
    setStatusMessage(`Searching for target: ${target}`);
    
    try {
        const result = await executeBinarySearch(State.array, 0, State.array.length - 1, target, 0);
        
        highlightLine(-1);
        if (result !== -1) {
            setStatusMessage(`Target ${target} found at index ${result}!`);
            setBarsClass([result], 'sorted');
        } else {
            setStatusMessage(`Target ${target} not found.`);
        }
        
        showSummaryModal("Binary Search");
        State.isExecuting = false;
    } catch (e) {
        State.isExecuting = false;
        if (e.message === "Stopped by user") {
            console.log("Binary Search Stopped");
            setStatusMessage("Execution Stopped");
        } else {
            console.error(e);
        }
    }
}

async function executeBinarySearch(arr, low, high, target, depth) {
    State.recursiveCalls++;
    if (depth > State.maxDepth) State.maxDepth = depth;
    updateStatsUI();
    
    const currNodeId = bsNodeId++;
    renderRecursionTree(currNodeId, `BS(${low}, ${high})`);
    pushCallStack(`binarySearch(${low}, ${high}, target)`);
    
    highlightLine(0); await sleep();
    highlightLine(1); await sleep();
    
    if (low > high) {
        popCallStack();
        return -1;
    }
    
    highlightLine(3); await sleep();
    let mid = Math.floor((low + high) / 2);
    
    setStatusMessage(`🤔 Looking at the middle element (${arr[mid]}). Is it the target (${target})?`);
    clearAllBarsClass();
    if(low !== mid) setBarsClass([low], 'compare'); // Low
    if(high !== mid) setBarsClass([high], 'compare'); // High
    setBarsClass([mid], 'swap'); // Mid
    
    State.comparisons++;
    updateStatsUI();
    
    highlightLine(5); await sleep();
    if (arr[mid] === target) {
        highlightLine(6); await sleep();
        document.getElementById(`tree-node-${currNodeId}`).classList.remove('active');
        popCallStack();
        return mid;
    }
    
    State.comparisons++;
    updateStatsUI();
    
    highlightLine(9); await sleep();
    if (arr[mid] > target) {
        highlightLine(10); await sleep();
        
        setStatusMessage(`✂️ The target (${target}) is smaller! Throwing away the right half.`);
        
        // Gray out right half
        for (let i = mid; i <= high; i++) {
            const bar = document.getElementById(`array-container-bar-${i}`);
            if(bar) bar.style.opacity = '0.2';
        }
        
        let res = await executeBinarySearch(arr, low, mid - 1, target, depth + 1);
        document.getElementById(`tree-node-${currNodeId}`).classList.remove('active');
        popCallStack();
        return res;
    }
    
    highlightLine(13); await sleep();
    setStatusMessage(`✂️ The target (${target}) is larger! Throwing away the left half.`);
    // Gray out left half
    for (let i = low; i <= mid; i++) {
        const bar = document.getElementById(`array-container-bar-${i}`);
        if(bar) bar.style.opacity = '0.2';
    }
    
    let res = await executeBinarySearch(arr, mid + 1, high, target, depth + 1);
    document.getElementById(`tree-node-${currNodeId}`).classList.remove('active');
    popCallStack();
    return res;
}

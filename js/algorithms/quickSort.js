const QuickSortData = {
    title: "Quick Sort",
    theoryTitle: "Quick Sort Algorithm",
    theoryDesc: "Quick sort is a divide and conquer algorithm that selects a 'pivot' element and partitions the array around it. <strong>Divide:</strong> Partition array such that elements less than pivot are on left, and greater on right. <strong>Conquer:</strong> Recursively sort sub-arrays. <strong>Combine:</strong> Done in place.",
    theoryTime: "O(n log n) - Best, Average. O(n²) - Worst",
    theorySpace: "O(log n) - Recursive stack space",
    code: `async function quickSort(arr, low, high) {
    if (low >= high) return;
    let pi = await partition(arr, low, high);
    await quickSort(arr, low, pi - 1);
    await quickSort(arr, pi + 1, high);
}

async function partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr, i, j);
        }
    }
    swap(arr, i + 1, high);
    return i + 1;
}`
};

let qsNodeId = 0;

async function runQuickSort() {
    qsNodeId = 0;
    renderCode(QuickSortData.code);
    renderTheory(QuickSortData.theoryTitle, QuickSortData.theoryDesc, QuickSortData.theoryTime, QuickSortData.theorySpace);
    clearRecursionTree();
    document.getElementById('current-algo-title').innerText = "Quick Sort Visualization";
    
    try {
        await executeQuickSort(State.array, 0, State.array.length - 1, 0);
        
        highlightLine(-1);
        setStatusMessage("Quick Sort Completed!");
        setBarsClass(State.array.map((_, i) => i), 'sorted');
        State.isExecuting = false;
        showSummaryModal("Quick Sort");
    } catch (e) {
        State.isExecuting = false;
        if (e.message === "Stopped by user") {
            console.log("Quick Sort Stopped");
            setStatusMessage("Execution Stopped");
        } else {
            console.error(e);
        }
    }
}

async function executeQuickSort(arr, low, high, depth) {
    State.recursiveCalls++;
    if (depth > State.maxDepth) State.maxDepth = depth;
    updateStatsUI();
    
    const currNodeId = qsNodeId++;
    renderRecursionTree(currNodeId, `quickSort(${low}, ${high})`);
    pushCallStack(`quickSort(${low}, ${high})`);
    
    highlightLine(0); await sleep();
    highlightLine(1); await sleep();
    
    if (low >= high) {
        popCallStack();
        return;
    }
    
    highlightLine(2); await sleep();
    let pi = await executePartition(arr, low, high);
    
    highlightLine(3); await sleep();
    await executeQuickSort(arr, low, pi - 1, depth + 1);
    
    highlightLine(4); await sleep();
    await executeQuickSort(arr, pi + 1, high, depth + 1);
    
    document.getElementById(`tree-node-${currNodeId}`).classList.remove('active');
    popCallStack();
}

async function executePartition(arr, low, high) {
    pushCallStack(`partition(${low}, ${high})`);
    setStatusMessage(`🎯 Selected ${arr[high]} as the Pivot! Now separating smaller and larger numbers...`);
    
    highlightLine(7); await sleep();
    highlightLine(8); await sleep();
    let pivot = arr[high];
    
    // Highlight pivot
    setBarsClass([high], 'sorted'); // using sorted color for pivot temporarily
    
    highlightLine(9); await sleep();
    let i = low - 1;
    
    highlightLine(10); await sleep();
    for (let j = low; j < high; j++) {
        highlightLine(10); await sleep();
        
        State.comparisons++;
        updateStatsUI();
        
        setStatusMessage(`🤔 Is ${arr[j]} smaller than the Pivot (${pivot})?`);
        setBarsClass([j, high], 'compare');
        highlightLine(11); await sleep();
        
        if (arr[j] < pivot) {
            i++;
            highlightLine(12); await sleep();
            
            State.operations++;
            updateStatsUI();
            
            // Swap
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
            
            setStatusMessage(`✅ Yes it is! Swapping ${arr[i]} and ${arr[j]} to the left side.`);
            setBarsClass([i, j], 'swap');
            updateBar(i, arr[i]);
            updateBar(j, arr[j]);
            
            highlightLine(13); await sleep();
        }
        clearAllBarsClass();
        setBarsClass([high], 'sorted'); // keep pivot highlighted
    }
    
    highlightLine(16); await sleep();
    State.operations++;
    updateStatsUI();
    
    let temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    
    setStatusMessage(`🔄 Finally, moving the Pivot (${arr[high]}) into its correct center spot!`);
    setBarsClass([i + 1, high], 'swap');
    updateBar(i + 1, arr[i + 1]);
    updateBar(high, arr[high]);
    await sleep();
    
    clearAllBarsClass();
    
    highlightLine(17); await sleep();
    popCallStack();
    return i + 1;
}

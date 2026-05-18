const MergeSortData = {
    title: "Merge Sort",
    theoryTitle: "Merge Sort Algorithm",
    theoryDesc: "Merge sort is a divide and conquer algorithm that divides an array into two halves, recursively sorts them, and then merges the sorted halves. <strong>Divide:</strong> Find the midpoint to divide the array into two halves. <strong>Conquer:</strong> Recursively sort sub-arrays. <strong>Combine:</strong> Merge the sorted sub-arrays into a single sorted array.",
    theoryTime: "O(n log n) - Best, Average, Worst",
    theorySpace: "O(n) - Requires extra space for merging",
    code: `async function mergeSort(arr, left, right) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    await mergeSort(arr, left, mid);
    await mergeSort(arr, mid + 1, right);
    await merge(arr, left, mid, right);
}

async function merge(arr, left, mid, right) {
    let temp = [];
    let i = left, j = mid + 1;
    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) temp.push(arr[i++]);
        else temp.push(arr[j++]);
    }
    while (i <= mid) temp.push(arr[i++]);
    while (j <= right) temp.push(arr[j++]);
    for (let k = 0; k < temp.length; k++) {
        arr[left + k] = temp[k];
    }
}`
};

// Global counter for recursion tree nodes
let msNodeId = 0;

async function runMergeSort() {
    msNodeId = 0;
    renderCode(MergeSortData.code);
    renderTheory(MergeSortData.theoryTitle, MergeSortData.theoryDesc, MergeSortData.theoryTime, MergeSortData.theorySpace);
    clearRecursionTree();
    document.getElementById('current-algo-title').innerText = "Merge Sort Visualization";
    
    try {
        await executeMergeSort(State.array, 0, State.array.length - 1, 0);
        
        // Final flourish
        highlightLine(-1);
        setStatusMessage("Merge Sort Completed!");
        setBarsClass(State.array.map((_, i) => i), 'sorted');
        State.isExecuting = false;
        showSummaryModal("Merge Sort");
    } catch (e) {
        State.isExecuting = false;
        if (e.message === "Stopped by user") {
            console.log("Merge Sort Stopped");
            setStatusMessage("Execution Stopped");
        } else {
            console.error(e);
        }
    }
}

async function executeMergeSort(arr, left, right, depth) {
    State.recursiveCalls++;
    if (depth > State.maxDepth) State.maxDepth = depth;
    updateStatsUI();
    
    const currNodeId = msNodeId++;
    renderRecursionTree(currNodeId, `mergeSort(${left}, ${right})`);
    pushCallStack(`mergeSort(${left}, ${right})`);
    
    highlightLine(0); await sleep(); // async function mergeSort(arr, left, right) {
    highlightLine(1); await sleep(); // if (left >= right) return;
    
    if (left >= right) {
        popCallStack();
        return;
    }
    
    highlightLine(2); await sleep(); // const mid = Math.floor((left + right) / 2);
    const mid = Math.floor((left + right) / 2);
    
    setStatusMessage(`✂️ Dividing Array into two smaller parts...`);
    
    highlightLine(3); await sleep(); // await mergeSort(arr, left, mid);
    await executeMergeSort(arr, left, mid, depth + 1);
    
    highlightLine(4); await sleep(); // await mergeSort(arr, mid + 1, right);
    await executeMergeSort(arr, mid + 1, right, depth + 1);
    
    highlightLine(5); await sleep(); // await merge(arr, left, mid, right);
    await executeMerge(arr, left, mid, right);
    
    document.getElementById(`tree-node-${currNodeId}`).classList.remove('active');
    popCallStack();
}

async function executeMerge(arr, left, mid, right) {
    pushCallStack(`merge(${left}, ${mid}, ${right})`);
    setStatusMessage(`👉 Merging the two smaller parts back together into sorted order!`);
    
    highlightLine(8); await sleep(); // async function merge(arr, left, mid, right) {
    highlightLine(9); await sleep(); // let temp = [];
    let temp = [];
    
    highlightLine(10); await sleep(); // let i = left, j = mid + 1;
    let i = left, j = mid + 1;
    
    highlightLine(11); await sleep(); // while (i <= mid && j <= right) {
    while (i <= mid && j <= right) {
        highlightLine(11); await sleep();
        
        State.comparisons++;
        updateStatsUI();
        
        setStatusMessage(`🤔 Comparing ${arr[i]} and ${arr[j]}... which is smaller?`);
        setBarsClass([i, j], 'compare');
        highlightLine(12); await sleep(); // if (arr[i] <= arr[j]) ...
        
        if (arr[i] <= arr[j]) {
            temp.push(arr[i]);
            i++;
        } else {
            highlightLine(13); await sleep(); // else temp.push(arr[j++]);
            temp.push(arr[j]);
            j++;
        }
        clearAllBarsClass();
    }
    
    highlightLine(15); await sleep(); // while (i <= mid) temp.push(arr[i++]);
    while (i <= mid) {
        temp.push(arr[i]);
        i++;
    }
    
    highlightLine(16); await sleep(); // while (j <= right) temp.push(arr[j++]);
    while (j <= right) {
        temp.push(arr[j]);
        j++;
    }
    
    highlightLine(17); await sleep(); // for (let k = 0; k < temp.length; k++) {
    for (let k = 0; k < temp.length; k++) {
        State.operations++;
        updateStatsUI();
        
        arr[left + k] = temp[k];
        
        setStatusMessage(`🔄 Moved ${temp[k]} into its new sorted spot!`);
        // Update UI Array — call updateBar FIRST (it clears classes), then set 'swap' so red color sticks
        updateBar(left + k, arr[left + k]);
        setBarsClass([left + k], 'swap');
        
        highlightLine(18); await sleep(); // arr[left + k] = temp[k];
        clearAllBarsClass();
    }
    
    popCallStack();
}

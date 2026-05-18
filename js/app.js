// Main Application Logic and Event Listeners

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Routing ---
    const landingPage = document.getElementById('landing-page');
    const dashboard = document.getElementById('dashboard');
    const battleDashboard = document.getElementById('battle-dashboard');
    
    document.getElementById('start-btn').addEventListener('click', () => {
        landingPage.classList.remove('active');
        dashboard.classList.add('active');
        init();
    });
    
    document.querySelector('.battle-mode-btn').addEventListener('click', () => {
        dashboard.classList.remove('active');
        battleDashboard.classList.add('active');
        // Initial setup for battle mode if needed
    });
    
    document.getElementById('exit-battle-btn').addEventListener('click', () => {
        battleDashboard.classList.remove('active');
        dashboard.classList.add('active');
    });

    // --- Tabs ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            e.target.classList.add('active');
            document.getElementById(e.target.dataset.target).classList.add('active');
        });
    });

    // --- Algorithm Selection ---
    const navBtns = document.querySelectorAll('.nav-btn:not(.battle-mode-btn)');
    navBtns.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            // Stop current execution
            stopAlgo();
            
            navBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            State.currentAlgo = e.target.dataset.algo;
            
            // Generate new array and reset
            initArray();
            
            // Update UI based on selection (lazy init)
            if (State.currentAlgo === 'merge') {
                document.getElementById('target-input-group').style.display = 'none';
                renderCode(MergeSortData.code);
                renderTheory(MergeSortData.theoryTitle, MergeSortData.theoryDesc, MergeSortData.theoryTime, MergeSortData.theorySpace);
                document.getElementById('current-algo-title').innerText = "Merge Sort Visualization";
            } else if (State.currentAlgo === 'quick') {
                document.getElementById('target-input-group').style.display = 'none';
                renderCode(QuickSortData.code);
                renderTheory(QuickSortData.theoryTitle, QuickSortData.theoryDesc, QuickSortData.theoryTime, QuickSortData.theorySpace);
                document.getElementById('current-algo-title').innerText = "Quick Sort Visualization";
            } else if (State.currentAlgo === 'binary') {
                document.getElementById('target-input-group').style.display = 'flex';
                renderCode(BinarySearchData.code);
                renderTheory(BinarySearchData.theoryTitle, BinarySearchData.theoryDesc, BinarySearchData.theoryTime, BinarySearchData.theorySpace);
                document.getElementById('current-algo-title').innerText = "Binary Search Visualization";
                // Pre-sort for binary search preview
                State.array.sort((a,b) => a - b);
                renderArray(State.array);
            }
        });
    });

    // --- Controls ---
    document.getElementById('play-btn').addEventListener('click', () => {
        console.log("Play button clicked! isPaused:", State.isPaused, "isExecuting:", State.isExecuting);
        if (State.isPaused) {
            console.log("Resuming...");
            resumeAlgo();
        } else if (!State.isExecuting) {
            console.log("Starting fresh...");
            // Start fresh
            resetState();
            State.isExecuting = true;
            // Restore array opacities (if binary search)
            renderArray(State.array); 
            
            console.log("Current algo:", State.currentAlgo);
            if (State.currentAlgo === 'merge') runMergeSort();
            else if (State.currentAlgo === 'quick') runQuickSort();
            else if (State.currentAlgo === 'binary') runBinarySearch();
        } else {
            console.log("Already executing and not paused. Doing nothing.");
        }
    });

    document.getElementById('pause-btn').addEventListener('click', () => {
        pauseAlgo();
    });

    document.getElementById('step-btn').addEventListener('click', () => {
        if (!State.isExecuting) {
            resetState();
            State.isExecuting = true;
            State.mode = 'step';
            renderArray(State.array);
            
            if (State.currentAlgo === 'merge') runMergeSort();
            else if (State.currentAlgo === 'quick') runQuickSort();
            else if (State.currentAlgo === 'binary') runBinarySearch();
        } else {
            stepAlgo();
        }
    });

    document.getElementById('reset-btn').addEventListener('click', () => {
        stopAlgo();
        initArray(); // generates new random array or resets current
    });
    
    document.getElementById('generate-btn').addEventListener('click', () => {
        stopAlgo();
        initArray();
    });
    
    // --- Inputs ---
    const sizeSlider = document.getElementById('size-slider');
    sizeSlider.addEventListener('input', (e) => {
        document.getElementById('size-val').innerText = e.target.value;
    });
    sizeSlider.addEventListener('change', (e) => {
        stopAlgo();
        initArray();
    });
    
    const speedSlider = document.getElementById('speed-slider');
    speedSlider.addEventListener('input', (e) => {
        State.speed = e.target.value;
        let speedText = "Medium";
        if (State.speed < 30) speedText = "Slow";
        if (State.speed > 70) speedText = "Fast";
        document.getElementById('speed-val').innerText = speedText;
    });

    document.getElementById('set-array-btn').addEventListener('click', () => {
        const val = document.getElementById('custom-array').value;
        if (val) {
            const arr = val.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
            if (arr.length > 0) {
                stopAlgo();
                State.array = arr;
                renderArray(State.array);
                resetState();
            }
        }
    });

    // --- Themes ---
    document.getElementById('theme-select').addEventListener('change', (e) => {
        document.body.className = e.target.value;
    });
    
    // --- Init Function ---
    function init() {
        initArray();
        // Load initial code and theory for Merge Sort
        renderCode(MergeSortData.code);
        renderTheory(MergeSortData.theoryTitle, MergeSortData.theoryDesc, MergeSortData.theoryTime, MergeSortData.theorySpace);
    }
    
    function initArray() {
        const size = parseInt(document.getElementById('size-slider').value);
        State.array = generateRandomArray(size, 10, 100);
        
        if (State.currentAlgo === 'binary') {
            State.array.sort((a, b) => a - b);
        }
        
        renderArray(State.array);
        resetState();
        clearRecursionTree();
        clearLog();
        setStatusMessage("Ready");
        highlightLine(-1);
    }
    
    // --- Battle Mode Logic (Basic) ---
    document.getElementById('battle-start-btn').addEventListener('click', async () => {
        const size = 15;
        const arr1 = generateRandomArray(size, 10, 100);
        const arr2 = [...arr1]; // Clone for fair comparison
        
        renderArray(arr1, 'battle-array-1');
        renderArray(arr2, 'battle-array-2');
        
        document.getElementById('battle-winner-text').innerText = "Battling...";
        
        // This is a mockup of battle execution. 
        // Real implementation would require modified async sorts that write to specific containers.
        // For simplicity, we just sort them normally with a visual delay.
        
        const b1Comp = document.getElementById('b1-comp');
        const b1Ops = document.getElementById('b1-ops');
        const b2Comp = document.getElementById('b2-comp');
        const b2Ops = document.getElementById('b2-ops');
        
        let c1=0, o1=0, c2=0, o2=0;
        
        // Very basic simulation for battle visually
        const p1 = simulateSort(arr1, 'battle-array-1', b1Comp, b1Ops, 'merge');
        const p2 = simulateSort(arr2, 'battle-array-2', b2Comp, b2Ops, 'quick');
        
        const results = await Promise.all([p1, p2]);
        
        document.getElementById('battle-winner-text').innerText = 
            results[0] < results[1] ? "Merge Sort Wins!" : "Quick Sort Wins!";
    });

    async function simulateSort(arr, containerId, compEl, opsEl, type) {
        const start = performance.now();
        // Just bubble sort visual mock for battle to show them moving
        for(let i=0; i<arr.length; i++){
            for(let j=0; j<arr.length-i-1; j++){
                compEl.innerText = parseInt(compEl.innerText) + 1;
                if(arr[j] > arr[j+1]){
                    opsEl.innerText = parseInt(opsEl.innerText) + 1;
                    let t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;
                    renderArray(arr, containerId);
                    await new Promise(r => setTimeout(r, 20)); // fixed speed for battle
                }
            }
        }
        setBarsClass(arr.map((_, i)=>i), 'sorted', containerId);
        return performance.now() - start;
    }
});

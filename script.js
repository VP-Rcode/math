const solveBtn = document.getElementById('solveBtn');
const mathInput = document.getElementById('mathInput');
const solutionArea = document.getElementById('solutionArea');
const finalResult = document.getElementById('finalResult');
const extraInfo = document.getElementById('extraInfo');

solveBtn.addEventListener('click', () => {
    const input = mathInput.value.trim();
    
    if (!input) {
        alert("Please enter a math problem!");
        return;
    }

    try {
        // Math.js evaluate function
        const result = math.evaluate(input);
        
        // Display result
        solutionArea.classList.remove('hidden');
        finalResult.innerText = result.toString();
        extraInfo.innerText = "Computed locally using Math.js Engine";
        
    } catch (error) {
        solutionArea.classList.remove('hidden');
        finalResult.innerText = "Error";
        extraInfo.innerText = "Check your syntax! (e.g., use '*' for multiplication)";
        console.error(error);
    }
});

// Allow 'Enter' key to trigger solve
mathInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') solveBtn.click();
});

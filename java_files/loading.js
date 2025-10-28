// Set the delay time to 5000 milliseconds (5 seconds)
const delayTime = 5000; 
const updateInterval = 50; // Update the percentage every 50ms
let elapsedTime = 0;

const progressBarText = document.getElementById('progress-text');

// Function to update the percentage text
function updateProgress() {
    elapsedTime += updateInterval;
    
    // Calculate percentage (clamped at 100%)
    let percentage = Math.min(100, Math.floor((elapsedTime / delayTime) * 100));
    
    // Update the display
    progressBarText.textContent = `${percentage}%`;

    // Continue updating until the time is up
    if (elapsedTime < delayTime) {
        setTimeout(updateProgress, updateInterval);
    }
}

// Start the progress updating function
updateProgress();

// The final redirect after the full 5 seconds
setTimeout(() => {
    // Redirect to the final destination: starter.html (in the root folder)
    window.location.href = "../main.html"; 
}, delayTime);
// This function handles the button click event
document.getElementById('start-load-btn').addEventListener('click', function() {
    
    // 1. Hide the modal immediately (optional, but good practice)
    document.getElementById('welcome-modal').style.display = 'none';

    // 2. Define the path to the next page: loading.html (in the other_html/ subfolder)
    const loadingPath = "other_html/loading.html";
    
    // 3. Redirect to the loading page
    // We use .replace() because this is the start of the sequence
    window.location.replace(loadingPath);
});

console.log("Welcome script loaded. Awaiting user interaction.");
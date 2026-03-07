document.addEventListener("DOMContentLoaded", function() {
    const fill = document.getElementById('progress-fill');
    const statusText = document.querySelector('#loading-container p');
    let i = 0;
    const interval = setInterval(() => {
        if (i < 100) {
            fill.style.width = i + '%';
            statusText.textContent = `Initializing... ${i}%`;
            i++;
        } else {
            statusText.textContent = 'Redirecting...';
            clearInterval(interval);
            setTimeout(function() {
                window.location.href = 'pages/home.html';
            }, 2000);
        }
    }, 40);
});
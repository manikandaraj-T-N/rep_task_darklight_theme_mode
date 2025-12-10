const toggleBtn = document.getElementById('toggleBtn');

// Load saved theme from localStorage
let savedMode = localStorage.getItem('theme');
if (savedMode === 'dark') {
    document.body.classList.add('dark');
} else {
    document.body.classList.add('light');
}

function updateToggleIcon() {
    // Show sun icon when in dark mode (to indicate switching to light)
    if (document.body.classList.contains('dark')) {
        toggleBtn.innerHTML = '<i class="fa-solid fa-sun" aria-hidden="true"></i>';
        toggleBtn.setAttribute('aria-label', 'Switch to light mode');
        toggleBtn.setAttribute('aria-pressed', 'true');
    } else {
        toggleBtn.innerHTML = '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
        toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        toggleBtn.setAttribute('aria-pressed', 'false');
    }
}

// Initialize icon
updateToggleIcon();

// Toggle Theme
toggleBtn.addEventListener('click', () => {
    if (document.body.classList.contains('light')) {
        document.body.classList.replace('light', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.replace('dark', 'light');
        localStorage.setItem('theme', 'light');
    }
    updateToggleIcon();
});

// Improve keyboard accessibility: ensure Space/Enter toggle works reliably (button already handles this, but keep for robustness)
toggleBtn.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') {
        e.preventDefault();
        toggleBtn.click();
    }
});

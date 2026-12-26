const toggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    toggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}

// Use the saved choice, otherwise follow the device setting
const deviceTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
applyTheme(localStorage.getItem('theme') || deviceTheme);

toggle.addEventListener('click', () => {
    const next = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
});

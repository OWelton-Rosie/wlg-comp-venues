// Toggle the site theme while respecting the user's system preference.

export function initThemeToggle() {
    const toggleButton = document.getElementById('theme-toggle');
    if (!toggleButton) return;

    const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');

    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem('theme');
    } catch (error) {
        console.warn('Theme preference could not be read:', error);
    }

    let currentTheme = savedTheme || (themeQuery.matches ? 'dark' : 'light');

    function applyTheme(theme) {
        document.body.classList.toggle('dark-mode', theme === 'dark');
        document.body.classList.toggle('light-mode', theme === 'light');
        toggleButton.textContent = theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
            savedTheme = theme;
        } catch (error) {
            console.warn('Theme preference could not be saved:', error);
        }
    }

    applyTheme(currentTheme);

    toggleButton.addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(currentTheme);
        saveTheme(currentTheme);
    });

    themeQuery.addEventListener('change', event => {
        if (savedTheme) return;
        currentTheme = event.matches ? 'dark' : 'light';
        applyTheme(currentTheme);
    });
}

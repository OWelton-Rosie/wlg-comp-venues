// Search venue names and comments, with keyboard shortcuts for quick access.

export function initSearch(venues, displayFunction) {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    const platform = navigator.userAgentData?.platform || navigator.platform || '';
    const isMac = platform.toUpperCase().includes('MAC');
    searchInput.placeholder = `Search venues (use '/' or ${isMac ? 'Cmd' : 'Ctrl'}+K)`;

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLocaleLowerCase();

        const matches = venues.filter(venue => {
            const name = String(venue.name || '').toLocaleLowerCase();
            const comment = String(venue.comment || '').toLocaleLowerCase();
            return name.includes(query) || comment.includes(query);
        });

        displayFunction(matches, query.length > 0);
    });

    document.addEventListener('keydown', event => {
        const target = event.target;
        const isTyping = target instanceof HTMLElement && (
            target.isContentEditable ||
            ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
        );

        if (event.key === '/' && !isTyping && !event.altKey && !event.ctrlKey && !event.metaKey) {
            event.preventDefault();
            searchInput.focus();
            searchInput.select();
        }

        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
    });
}

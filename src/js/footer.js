// Load the shared footer from the same deployment as the current page.

const footerContainer = document.getElementById('footer');

if (footerContainer) {
    fetch('./footer.html')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Footer request failed: HTTP ${response.status}`);
            }
            return response.text();
        })
        .then(markup => {
            footerContainer.innerHTML = markup;
        })
        .catch(error => {
            console.error('Unable to load the footer:', error);
        });
}

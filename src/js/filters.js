// Filter venues by their feasibility category.

import { displayVenues } from './ui.js';
import { venues } from './data.js';

export function initFilters() {
    const filterRadios = document.querySelectorAll('.filters input[type="radio"]');
    if (!filterRadios.length) return;

    filterRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (!radio.checked) return;

            filterRadios.forEach(item => {
                item.parentElement.classList.toggle('active', item.checked);
            });

            const filter = radio.value.toLowerCase();
            const matchingVenues = filter === 'all'
                ? venues
                : venues.filter(venue => venue.feasibility.toLowerCase() === filter);

            displayVenues(matchingVenues);
        });
    });

    const checkedRadio = document.querySelector('.filters input[type="radio"]:checked');
    checkedRadio?.parentElement.classList.add('active');
}

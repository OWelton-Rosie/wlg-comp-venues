// Render venue data and manage expandable feasibility categories.

export const venueList = document.getElementById('venue-list');

const changeRequestUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeUL7smwdQPWHp1Xgl7rZnyWGPUghqX8f7n7u0uj4lg8JkvlA/viewform?usp=dialog';

function normalizeFeasibility(feasibility) {
    const value = feasibility.trim().toLowerCase();
    if (value === 'pbq') return 'PBQ only';

    return value
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function getFeasibilityClass(feasibility) {
    return feasibility.trim().toLowerCase().replace(/\s+/g, '-');
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function createVenueCard(venue) {
    const card = createElement('article', 'venue-card');
    const heading = createElement('h2', '', venue.name);
    const feasibility = createElement(
        'p',
        getFeasibilityClass(venue.feasibility),
        normalizeFeasibility(venue.feasibility)
    );
    const details = createElement('div', 'details');

    card.append(heading, feasibility);
    details.append(createElement('p', '', venue.comment || ''));

    if (Array.isArray(venue.features) && venue.features.length) {
        details.append(createElement('h3', '', 'Features:'));

        const featureList = createElement('ul', 'venue-features');
        venue.features.forEach(feature => {
            featureList.append(createElement('li', '', feature));
        });
        details.append(featureList);
    }

    if (venue.link) {
        const link = createElement('a', '', 'View website');
        link.href = venue.link;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        details.append(link);
    } else {
        const notice = createElement('p', 'no-link');
        const emphasis = document.createElement('strong');
        emphasis.textContent = 'No website available (if you have found one, ';
        const requestLink = createElement('a', '', 'request a change');
        requestLink.href = changeRequestUrl;
        requestLink.target = '_blank';
        requestLink.rel = 'noopener noreferrer';
        emphasis.append(requestLink, document.createTextNode(').'));
        notice.append(emphasis);
        details.append(notice);
    }

    card.append(details);
    return card;
}

function createCategory(category, categoryVenues, searchActive) {
    const expanded = category === 'feasible' || category === 'pbq' || searchActive;
    const section = createElement('section', 'category');
    const header = createElement('button', 'category-header', null);
    const heading = createElement('span', '', `${normalizeFeasibility(category)} venues`);
    const arrow = createElement('span', 'arrow');

    header.type = 'button';
    header.setAttribute('aria-expanded', String(expanded));
    header.append(heading, arrow);
    header.classList.add(expanded ? 'expanded' : 'collapsed');

    const content = createElement('div', 'category-content');
    content.hidden = !expanded;

    categoryVenues
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
        .forEach(venue => content.append(createVenueCard(venue)));

    header.addEventListener('click', () => {
        const isExpanded = header.getAttribute('aria-expanded') === 'true';
        header.setAttribute('aria-expanded', String(!isExpanded));
        header.classList.toggle('expanded', !isExpanded);
        header.classList.toggle('collapsed', isExpanded);
        content.hidden = isExpanded;
    });

    section.append(header, content);
    return section;
}

export function displayVenues(list, searchActive = false) {
    if (!venueList) return;

    const fragment = document.createDocumentFragment();

    if (!list.length) {
        fragment.append(createElement('p', '', 'No venues found.'));
        venueList.replaceChildren(fragment);
        return;
    }

    const grouped = new Map();
    list.forEach(venue => {
        const category = venue.feasibility.trim().toLowerCase();
        if (!grouped.has(category)) grouped.set(category, []);
        grouped.get(category).push(venue);
    });

    [...grouped.keys()]
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }))
        .forEach(category => {
            fragment.append(createCategory(category, grouped.get(category), searchActive));
        });

    venueList.replaceChildren(fragment);
}

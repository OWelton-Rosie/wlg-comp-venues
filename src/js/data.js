// Load venue records from one JSON file per feasibility category.

export let venues = [];

const dataFiles = [
    'venues-feasible.json',
    'venues-pbq.json',
    'venues-potentially-feasible.json',
    'venues-unfeasible.json'
];

export async function fetchVenues() {
    try {
        const responses = await Promise.all(
            dataFiles.map(file => fetch(file))
        );

        const failedResponse = responses.find(response => !response.ok);
        if (failedResponse) {
            throw new Error(`Failed to load venue data: HTTP ${failedResponse.status}`);
        }

        const categories = await Promise.all(
            responses.map(response => response.json())
        );

        if (!categories.every(Array.isArray)) {
            throw new TypeError('Venue data files must contain JSON arrays.');
        }

        venues = categories.flat();
        return venues;
    } catch (error) {
        console.error('Failed to load venues:', error);
        venues = [];
        return venues;
    }
}

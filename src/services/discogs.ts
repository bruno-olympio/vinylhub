import axios from 'axios';
import type { DiscogsSearchResult, DiscogsRelease } from '../types';

const DISCOGS_API_URL = 'https://api.discogs.com';
const DISCOGS_TOKEN = 'YdfliHuRyFRoODmPodnBHTcgwiWSfdDNMcwjgDPv';

const discogsClient = axios.create({
    baseURL: DISCOGS_API_URL,
    headers: {
        'Authorization': `Discogs token=${DISCOGS_TOKEN}`,
        'User-Agent': 'VinilBlue/1.0',
    },
});

// Rate limiting: 60 requests per minute
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1000; // 1 second between requests

const throttle = async () => {
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime;
    if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
        await new Promise(resolve => setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest));
    }
    lastRequestTime = Date.now();
};

export const searchAlbums = async (query: string, page = 1, perPage = 20): Promise<{
    results: DiscogsSearchResult[];
    pagination: { pages: number; items: number };
}> => {
    await throttle();

    const response = await discogsClient.get('/database/search', {
        params: {
            q: query,
            type: 'release',
            format: 'vinyl',
            page,
            per_page: perPage,
        },
    });

    return {
        results: response.data.results,
        pagination: response.data.pagination,
    };
};

export const getAlbumDetails = async (releaseId: number): Promise<DiscogsRelease> => {
    await throttle();

    const response = await discogsClient.get(`/releases/${releaseId}`);
    return response.data;
};

export const getMarketValue = async (releaseId: number): Promise<{
    lowest: number | null;
    median: number | null;
    highest: number | null;
}> => {
    await throttle();

    try {
        const response = await discogsClient.get(`/marketplace/price_suggestions/${releaseId}`);
        const prices = response.data;

        // Get vinyl-specific prices if available
        const vinylPrices = prices['Vinyl'] || prices['LP'] || Object.values(prices)[0] || {};

        return {
            lowest: vinylPrices.min || null,
            median: vinylPrices.median || null,
            highest: vinylPrices.max || null,
        };
    } catch {
        // Price suggestions may not be available for all releases
        return { lowest: null, median: null, highest: null };
    }
};

// Convert Discogs data to our Album format
export const mapDiscogsToAlbum = (release: DiscogsRelease) => ({
    discogs_id: release.id,
    title: release.title,
    artist: release.artists?.map(a => a.name).join(', ') || 'Unknown Artist',
    year: release.year || null,
    genre: release.genres?.join(', ') || null,
    cover_url: release.images?.[0]?.uri || null,
    label: release.labels?.[0]?.name || null,
    country: release.country || null,
    format: 'Vinyl',
    tracklist: release.tracklist?.map(t => ({
        position: t.position,
        title: t.title,
        duration: t.duration,
    })) || null,
    lowest_price: release.lowest_price || null,
});

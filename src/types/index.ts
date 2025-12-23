// Database Types
export interface Profile {
    id: string;
    email: string;
    full_name: string | null;
    username: string | null;
    avatar_url: string | null;
    bio: string | null;
    location: string | null;
    is_pro: boolean;
    created_at: string;
}

export interface Album {
    id: string;
    discogs_id: number;
    title: string;
    artist: string;
    year: number | null;
    genre: string | null;
    cover_url: string | null;
    label: string | null;
    country: string | null;
    format: string | null;
    tracklist: Track[] | null;
    lowest_price: number | null;
    median_price: number | null;
    highest_price: number | null;
}

export interface Track {
    position: string;
    title: string;
    duration: string;
}

export interface CollectionItem {
    id: string;
    user_id: string;
    album_id: string;
    condition: 'M' | 'NM' | 'VG+' | 'VG' | 'G+' | 'G' | 'F' | 'P';
    notes: string | null;
    purchase_price: number | null;
    purchase_date: string | null;
    added_at: string;
    album?: Album;
}

export interface WishlistItem {
    id: string;
    user_id: string;
    album_id: string;
    priority: 'high' | 'medium' | 'low';
    max_price: number | null;
    notes: string | null;
    added_at: string;
    album?: Album;
}

// Discogs API Types
export interface DiscogsSearchResult {
    id: number;
    title: string;
    thumb: string;
    cover_image: string;
    year: string;
    format: string[];
    label: string[];
    genre: string[];
    style: string[];
    country: string;
}

export interface DiscogsRelease {
    id: number;
    title: string;
    artists: { name: string }[];
    year: number;
    genres: string[];
    styles: string[];
    labels: { name: string }[];
    country: string;
    images: { uri: string; type: string }[];
    tracklist: { position: string; title: string; duration: string }[];
    lowest_price: number;
}

// Auth Types
export interface AuthState {
    user: Profile | null;
    loading: boolean;
    error: string | null;
}

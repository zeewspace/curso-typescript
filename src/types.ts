export interface Movie {
    id: string;
    title: string;
    year: number;
    genre: string;
    rating: number | null;
    status: string;
    poster: string;
    notes: string;
    addedAt: string;
}
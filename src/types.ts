export interface Movie {
    readonly id: string;
    title: string;
    year: number;
    genre: string;
    rating: number | null;
    status: string;
    poster: string;
    notes?: string;
    readonly addedAt: string;
}
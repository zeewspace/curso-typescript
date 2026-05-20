export type MovieStatus = 'watched' | 'pending' | 'watching';
export type MovieGenre = 'action' | 'drama' | 'comedy' | 'horror' | 'scifi'

export interface Movie {
    readonly id: string;
    title: string;
    year: number;
    genre: MovieGenre;
    rating: number | null;
    status: MovieStatus;
    poster: string;
    notes?: string;
    readonly addedAt: string;
}

export interface MovieInput {
    title: string;
    year: number;
    genre: MovieGenre;
    rating?: string;
    status: MovieStatus;
}

type ID = string | number;
type Callback = (m: Movie) => void;

export type MovieFilter = MovieStatus | 'all';

export interface MovieHandler {
    onToggle: (id: string) => void;
    onRemove: (id: string) => void;
}
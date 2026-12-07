export declare const STUDIO_SHOWTIMES_INCLUDE: {
    movie: {
        select: {
            id: boolean;
            title: boolean;
            description: boolean;
            duration: boolean;
            posterUrl: boolean;
            trailerUrl: boolean;
            category: boolean;
            ageRating: boolean;
        };
    };
    showtimes: {
        include: {
            movie: {
                select: {
                    id: boolean;
                    title: boolean;
                    description: boolean;
                    duration: boolean;
                    posterUrl: boolean;
                    trailerUrl: boolean;
                    category: boolean;
                    ageRating: boolean;
                };
            };
        };
        orderBy: {
            startTime: "asc";
        };
    };
};
export interface MovieSummary {
    id: number;
    title: string;
    description: string | null;
    duration: number;
    posterUrl: string | null;
    trailerUrl: string | null;
    category: string | null;
    ageRating: string | null;
}
interface StudioWithShowtimes {
    movieTitle: string | null;
    totalCapacity: number;
    rows?: number | null;
    seatsPerRow?: number | null;
    screeningTimes?: any;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    movie?: MovieSummary | null;
    seats?: Array<{
        row: string;
    }>;
    showtimes?: Array<{
        startTime: Date | string;
        movie?: MovieSummary | null;
    }>;
    [key: string]: any;
}
export declare function formatStudioWithMovieTitle<T extends StudioWithShowtimes>(studio: T): Omit<T, "showtimes"> & {
    rows: number | null;
    seatsPerRow: number | null;
    movie: {
        trailerEmbedUrl: string | null;
        id: number;
        title: string;
        description: string | null;
        duration: number;
        posterUrl: string | null;
        trailerUrl: string | null;
        category: string | null;
        ageRating: string | null;
    } | null;
    movieTitle: string | null;
    movieTitles: string[];
    screeningTimes: string[];
    startDate: string | Date | null;
    endDate: string | Date | null;
};
export {};

export declare const STUDIO_SHOWTIMES_INCLUDE: {
    showtimes: {
        include: {
            movie: {
                select: {
                    title: boolean;
                };
            };
        };
        orderBy: {
            startTime: "asc";
        };
    };
};
interface StudioWithShowtimes {
    movieTitle: string | null;
    showtimes?: Array<{
        startTime: Date | string;
        movie?: {
            title: string;
        } | null;
    }>;
    [key: string]: any;
}
export declare function formatStudioWithMovieTitle<T extends StudioWithShowtimes>(studio: T): Omit<T, "showtimes"> & {
    movieTitle: string | null;
    movieTitles: string[];
};
export {};

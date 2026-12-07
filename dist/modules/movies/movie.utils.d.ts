export declare function extractYoutubeVideoId(url?: string | null): string | null;
export declare function getYoutubeEmbedUrl(url?: string | null): string | null;
export declare function formatMovieWithTrailer<T extends {
    trailerUrl?: string | null;
}>(movie: T): T & {
    trailerEmbedUrl: string | null;
};

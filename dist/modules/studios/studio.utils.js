"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STUDIO_SHOWTIMES_INCLUDE = void 0;
exports.formatStudioWithMovieTitle = formatStudioWithMovieTitle;
const movie_utils_1 = require("../movies/movie.utils");
const MOVIE_SUMMARY_SELECT = {
    id: true,
    title: true,
    description: true,
    duration: true,
    posterUrl: true,
    trailerUrl: true,
    category: true,
    ageRating: true,
};
exports.STUDIO_SHOWTIMES_INCLUDE = {
    movie: {
        select: MOVIE_SUMMARY_SELECT,
    },
    showtimes: {
        include: {
            movie: {
                select: MOVIE_SUMMARY_SELECT,
            },
        },
        orderBy: {
            startTime: 'asc',
        },
    },
};
function formatShowtimeClock(startTime) {
    return new Date(startTime).toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Jakarta',
    });
}
function formatStudioWithMovieTitle(studio) {
    const { showtimes, ...rest } = studio;
    const now = new Date();
    const showtimesList = showtimes ?? [];
    const upcomingShowtimes = showtimesList.filter((s) => new Date(s.startTime) >= now && s.movie);
    const upcomingTitles = upcomingShowtimes.map((s) => s.movie.title);
    const allShowtimeMovies = showtimesList.filter((s) => s.movie).map((s) => s.movie);
    const allShowtimeTitles = allShowtimeMovies.map((m) => m.title);
    const orderedShowtimeTitles = upcomingTitles.length > 0 ? upcomingTitles : allShowtimeTitles;
    const rawMovie = studio.movie ?? upcomingShowtimes[0]?.movie ?? allShowtimeMovies[0] ?? null;
    const resolvedMovie = rawMovie
        ? {
            ...rawMovie,
            trailerEmbedUrl: (0, movie_utils_1.getYoutubeEmbedUrl)(rawMovie.trailerUrl),
        }
        : null;
    const resolvedMovieTitle = studio.movieTitle || orderedShowtimeTitles[0] || resolvedMovie?.title || null;
    const movieTitles = Array.from(new Set([
        ...(studio.movieTitle ? [studio.movieTitle] : []),
        ...allShowtimeTitles,
    ]));
    const derivedRows = studio.rows ??
        (Array.isArray(studio.seats) && studio.seats.length > 0
            ? new Set(studio.seats.map((s) => s.row)).size
            : null);
    const derivedSeatsPerRow = studio.seatsPerRow ??
        (derivedRows && studio.totalCapacity ? Math.floor(studio.totalCapacity / derivedRows) : null);
    const resolvedScreeningTimes = Array.isArray(studio.screeningTimes)
        ? studio.screeningTimes.map((t) => String(t))
        : Array.from(new Set(showtimesList.map((s) => formatShowtimeClock(s.startTime))));
    return {
        ...rest,
        rows: derivedRows,
        seatsPerRow: derivedSeatsPerRow,
        movie: resolvedMovie,
        movieTitle: resolvedMovieTitle,
        movieTitles,
        screeningTimes: resolvedScreeningTimes,
        startDate: studio.startDate ?? null,
        endDate: studio.endDate ?? null,
    };
}
//# sourceMappingURL=studio.utils.js.map
import { getYoutubeEmbedUrl } from '../movies/movie.utils';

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

export const STUDIO_SHOWTIMES_INCLUDE = {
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
      startTime: 'asc' as const,
    },
  },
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
  seats?: Array<{ row: string }>;
  showtimes?: Array<{
    startTime: Date | string;
    movie?: MovieSummary | null;
  }>;
  [key: string]: any;
}

function formatShowtimeClock(startTime: Date | string): string {
  return new Date(startTime).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  });
}

/**
 * Normalizes a studio record so it exposes `movieTitle`, `movieTitles`, `movie`,
 * `rows`, `seatsPerRow`, `screeningTimes` (Jadwal Penayangan), and `startDate`/`endDate`
 * (Masa Tayang) consistently across both Studio and Cinema endpoints.
 */
export function formatStudioWithMovieTitle<T extends StudioWithShowtimes>(studio: T) {
  const { showtimes, ...rest } = studio;
  const now = new Date();
  const showtimesList = showtimes ?? [];

  const upcomingShowtimes = showtimesList.filter((s) => new Date(s.startTime) >= now && s.movie);
  const upcomingTitles = upcomingShowtimes.map((s) => s.movie!.title);
  const allShowtimeMovies = showtimesList.filter((s) => s.movie).map((s) => s.movie!);
  const allShowtimeTitles = allShowtimeMovies.map((m) => m.title);

  const orderedShowtimeTitles = upcomingTitles.length > 0 ? upcomingTitles : allShowtimeTitles;
  const rawMovie = studio.movie ?? upcomingShowtimes[0]?.movie ?? allShowtimeMovies[0] ?? null;
  const resolvedMovie = rawMovie
    ? {
        ...rawMovie,
        trailerEmbedUrl: getYoutubeEmbedUrl(rawMovie.trailerUrl),
      }
    : null;
  const resolvedMovieTitle = studio.movieTitle || orderedShowtimeTitles[0] || resolvedMovie?.title || null;
  const movieTitles = Array.from(
    new Set([
      ...(studio.movieTitle ? [studio.movieTitle] : []),
      ...allShowtimeTitles,
    ]),
  );

  const derivedRows =
    studio.rows ??
    (Array.isArray(studio.seats) && studio.seats.length > 0
      ? new Set(studio.seats.map((s) => s.row)).size
      : null);

  const derivedSeatsPerRow =
    studio.seatsPerRow ??
    (derivedRows && studio.totalCapacity ? Math.floor(studio.totalCapacity / derivedRows) : null);

  const resolvedScreeningTimes: string[] = Array.isArray(studio.screeningTimes)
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

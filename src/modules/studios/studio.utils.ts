export const STUDIO_SHOWTIMES_INCLUDE = {
  showtimes: {
    include: {
      movie: {
        select: {
          title: true,
        },
      },
    },
    orderBy: {
      startTime: 'asc' as const,
    },
  },
};

interface StudioWithShowtimes {
  movieTitle: string | null;
  showtimes?: Array<{
    startTime: Date | string;
    movie?: { title: string } | null;
  }>;
  [key: string]: any;
}

/**
 * Normalizes a studio record so it always exposes `movieTitle` (preferring an
 * explicitly set studio `movieTitle`, falling back to scheduled showtime movies)
 * and `movieTitles` without leaking the raw nested `showtimes` list.
 */
export function formatStudioWithMovieTitle<T extends StudioWithShowtimes>(studio: T) {
  const { showtimes, ...rest } = studio;
  const now = new Date();
  const showtimesList = showtimes ?? [];

  const upcomingTitles = showtimesList
    .filter((s) => new Date(s.startTime) >= now && s.movie?.title)
    .map((s) => s.movie!.title);

  const allShowtimeTitles = showtimesList
    .filter((s) => s.movie?.title)
    .map((s) => s.movie!.title);

  const orderedShowtimeTitles = upcomingTitles.length > 0 ? upcomingTitles : allShowtimeTitles;
  const resolvedMovieTitle = studio.movieTitle || orderedShowtimeTitles[0] || null;
  const movieTitles = Array.from(
    new Set([
      ...(studio.movieTitle ? [studio.movieTitle] : []),
      ...allShowtimeTitles,
    ]),
  );

  return {
    ...rest,
    movieTitle: resolvedMovieTitle,
    movieTitles,
  };
}

import { formatStudioWithMovieTitle } from './studio.utils';

describe('formatStudioWithMovieTitle', () => {
  it('prefers explicit studio movieTitle and merges unique showtime movie titles', () => {
    const result = formatStudioWithMovieTitle({
      id: 1,
      cinemaId: 1,
      name: 'Studio 1',
      movieTitle: 'Interstellar',
      totalCapacity: 24,
      showtimes: [
        { startTime: new Date(Date.now() + 3600000), movie: { title: 'Gladiator II' } },
        { startTime: new Date(Date.now() + 7200000), movie: { title: 'Interstellar' } },
      ],
    });

    expect(result.movieTitle).toBe('Interstellar');
    expect(result.movieTitles).toEqual(['Interstellar', 'Gladiator II']);
    expect((result as any).showtimes).toBeUndefined();
  });

  it('falls back to upcoming showtime movie title when studio movieTitle is null', () => {
    const result = formatStudioWithMovieTitle({
      id: 2,
      cinemaId: 1,
      name: 'Studio 2',
      movieTitle: null,
      totalCapacity: 24,
      showtimes: [
        { startTime: new Date(Date.now() - 3600000), movie: { title: 'Old Movie' } },
        { startTime: new Date(Date.now() + 3600000), movie: { title: 'Upcoming Movie' } },
      ],
    });

    expect(result.movieTitle).toBe('Upcoming Movie');
    expect(result.movieTitles).toEqual(['Old Movie', 'Upcoming Movie']);
  });

  it('returns null movieTitle and empty movieTitles when neither is set', () => {
    const result = formatStudioWithMovieTitle({
      id: 3,
      cinemaId: 1,
      name: 'Studio 3',
      movieTitle: null,
      totalCapacity: 24,
      showtimes: [],
    });

    expect(result.movieTitle).toBeNull();
    expect(result.movieTitles).toEqual([]);
  });
});

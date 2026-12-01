import { formatStudioWithMovieTitle } from './studio.utils';

describe('formatStudioWithMovieTitle', () => {
  it('prefers explicit studio movieTitle and merges unique showtime movie titles', () => {
    const result = formatStudioWithMovieTitle({
      id: 1,
      cinemaId: 1,
      name: 'Studio 1',
      movieTitle: 'Interstellar',
      totalCapacity: 200,
      rows: 10,
      seatsPerRow: 20,
      screeningTimes: ['11:00', '13:45', '15:30', '17:15', '20:00'],
      startDate: new Date('2026-12-03T00:00:00.000Z'),
      endDate: new Date('2026-12-19T00:00:00.000Z'),
      showtimes: [
        {
          startTime: new Date(Date.now() + 3600000),
          movie: {
            id: 2,
            title: 'Gladiator II',
            description: null,
            category: 'Aksi',
            duration: 150,
            ageRating: 'R13+',
            posterUrl: null,
            trailerUrl: null,
          },
        },
        {
          startTime: new Date(Date.now() + 7200000),
          movie: {
            id: 1,
            title: 'Interstellar',
            description: null,
            category: 'Fiksi',
            duration: 169,
            ageRating: 'SU',
            posterUrl: null,
            trailerUrl: null,
          },
        },
      ],
    });

    expect(result.movieTitle).toBe('Interstellar');
    expect(result.movieTitles).toEqual(['Interstellar', 'Gladiator II']);
    expect(result.rows).toBe(10);
    expect(result.seatsPerRow).toBe(20);
    expect(result.screeningTimes).toEqual(['11:00', '13:45', '15:30', '17:15', '20:00']);
    expect(result.startDate).toEqual(new Date('2026-12-03T00:00:00.000Z'));
    expect(result.endDate).toEqual(new Date('2026-12-19T00:00:00.000Z'));
    expect((result as any).showtimes).toBeUndefined();
  });

  it('falls back to upcoming showtime movie and screening times when studio fields are unset', () => {
    const result = formatStudioWithMovieTitle({
      id: 2,
      cinemaId: 1,
      name: 'Studio 2',
      movieTitle: null,
      totalCapacity: 24,
      seats: [
        { row: 'A' },
        { row: 'A' },
        { row: 'B' },
        { row: 'B' },
      ],
      showtimes: [
        {
          startTime: new Date(Date.now() - 3600000),
          movie: {
            id: 1,
            title: 'Old Movie',
            description: null,
            category: 'Drama',
            duration: 120,
            ageRating: 'SU',
            posterUrl: null,
            trailerUrl: null,
          },
        },
        {
          startTime: new Date(Date.now() + 3600000),
          movie: {
            id: 2,
            title: 'Upcoming Movie',
            description: null,
            category: 'Horor',
            duration: 110,
            ageRating: 'R18+',
            posterUrl: null,
            trailerUrl: null,
          },
        },
      ],
    });

    expect(result.movieTitle).toBe('Upcoming Movie');
    expect(result.movie?.category).toBe('Horor');
    expect(result.movieTitles).toEqual(['Old Movie', 'Upcoming Movie']);
    expect(result.rows).toBe(2);
    expect(result.seatsPerRow).toBe(12);
    expect(result.screeningTimes.length).toBeGreaterThan(0);
    expect(result.startDate).toBeNull();
    expect(result.endDate).toBeNull();
  });

  it('returns null movieTitle and empty arrays when neither is set', () => {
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
    expect(result.movie).toBeNull();
    expect(result.screeningTimes).toEqual([]);
  });
});

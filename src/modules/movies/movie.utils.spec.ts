import { extractYoutubeVideoId, getYoutubeEmbedUrl } from './movie.utils';

describe('movie.utils YouTube helpers', () => {
  it('extracts video ID from standard watch, short youtu.be, shorts, and embed URLs', () => {
    expect(extractYoutubeVideoId('https://www.youtube.com/watch?v=uYPbbksJxIg')).toBe('uYPbbksJxIg');
    expect(extractYoutubeVideoId('https://youtu.be/uYPbbksJxIg?si=abc')).toBe('uYPbbksJxIg');
    expect(extractYoutubeVideoId('https://www.youtube.com/shorts/uYPbbksJxIg')).toBe('uYPbbksJxIg');
    expect(extractYoutubeVideoId('https://www.youtube.com/embed/uYPbbksJxIg')).toBe('uYPbbksJxIg');
  });

  it('converts YouTube links into embed URLs and returns null for empty input', () => {
    expect(getYoutubeEmbedUrl('https://www.youtube.com/watch?v=zSWdZVtXT7E')).toBe(
      'https://www.youtube.com/embed/zSWdZVtXT7E',
    );
    expect(getYoutubeEmbedUrl('https://youtu.be/zSWdZVtXT7E')).toBe(
      'https://www.youtube.com/embed/zSWdZVtXT7E',
    );
    expect(getYoutubeEmbedUrl('')).toBeNull();
    expect(getYoutubeEmbedUrl(null)).toBeNull();
  });
});

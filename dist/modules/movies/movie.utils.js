"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractYoutubeVideoId = extractYoutubeVideoId;
exports.getYoutubeEmbedUrl = getYoutubeEmbedUrl;
exports.formatMovieWithTrailer = formatMovieWithTrailer;
function extractYoutubeVideoId(url) {
    if (!url)
        return null;
    const trimmed = url.trim();
    if (!trimmed)
        return null;
    try {
        const parsed = new URL(trimmed);
        const hostname = parsed.hostname.replace(/^www\./, '').toLowerCase();
        if (hostname === 'youtu.be') {
            const id = parsed.pathname.split('/').filter(Boolean)[0];
            return id || null;
        }
        if (hostname === 'youtube.com' || hostname === 'm.youtube.com' || hostname === 'youtube-nocookie.com') {
            if (parsed.pathname === '/watch') {
                return parsed.searchParams.get('v');
            }
            const segments = parsed.pathname.split('/').filter(Boolean);
            if (segments.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(segments[0])) {
                return segments[1];
            }
        }
    }
    catch {
        return null;
    }
    return null;
}
function getYoutubeEmbedUrl(url) {
    if (!url || !url.trim())
        return null;
    const videoId = extractYoutubeVideoId(url);
    if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
    }
    return url.trim();
}
function formatMovieWithTrailer(movie) {
    return {
        ...movie,
        trailerEmbedUrl: getYoutubeEmbedUrl(movie.trailerUrl),
    };
}
//# sourceMappingURL=movie.utils.js.map
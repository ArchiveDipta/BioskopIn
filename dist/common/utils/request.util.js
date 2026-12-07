"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRequestBaseUrl = getRequestBaseUrl;
function getRequestBaseUrl(req) {
    const forwardedProto = req?.headers?.['x-forwarded-proto']
        ?.split(',')[0]
        ?.trim();
    const protocol = forwardedProto || req?.protocol || 'https';
    const host = req?.get?.('host') || req?.headers?.host;
    if (host) {
        return `${protocol}://${host}`;
    }
    return process.env.APP_URL || 'https://bioskopin-production.up.railway.app';
}
//# sourceMappingURL=request.util.js.map
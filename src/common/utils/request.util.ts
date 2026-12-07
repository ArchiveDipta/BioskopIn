export function getRequestBaseUrl(req: any): string {
  const forwardedProto = (req?.headers?.['x-forwarded-proto'] as string | undefined)
    ?.split(',')[0]
    ?.trim();
  const protocol = forwardedProto || req?.protocol || 'https';
  const host = req?.get?.('host') || req?.headers?.host;

  if (host) {
    return `${protocol}://${host}`;
  }

  return process.env.APP_URL || 'https://bioskopin-production.up.railway.app';
}


// src/lib/storage/media.ts

export type MediaBucket =
  | 'memory-photos'
  | 'timeline-photos'
  | 'letter-audio'
  | 'background-music';

export function getPublicStorageUrl(
  bucket: MediaBucket,
  path: string | null | undefined,
  version?: string | null
): string | null {
  if (!path) return null;

  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;

  let url: string;

  if (path.startsWith('http://') || path.startsWith('https://')) {
    url = path;
  } else {
    if (!base) return null;

    const clean = path.replace(/^\/+/, '');
    url = `${base}/storage/v1/object/public/${bucket}/${clean}`;
  }

  // Give updated images a new URL so stale cached images are not reused.
  if (version) {
    const separator = url.includes('?') ? '&' : '?';
    url += `${separator}v=${encodeURIComponent(version)}`;
  }

  return url;
}

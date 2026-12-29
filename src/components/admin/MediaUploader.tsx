// src/components/admin/MediaUploader.tsx
'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { MediaBucket } from '@/lib/storage/media';

export function MediaUploader({
  bucket,
  accept,
  maxBytes,
  currentPath,
  onUploaded,
}: {
  bucket: MediaBucket;
  accept: string;
  maxBytes: number;
  currentPath?: string | null;
  onUploaded: (path: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    if (file.size > maxBytes) {
      setError(`File exceeds ${(maxBytes / (1024 * 1024)).toFixed(1)} MB limit.`);
      return;
    }

    setUploading(true);
    const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
    const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;

    const supabase = createClient();
    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
      upsert: false,
      contentType: file.type,
    });

    setUploading(false);
    if (uploadError) {
      setError(uploadError.message);
      return;
    }
    onUploaded(path);
  };

  return (
    <div className="space-y-1.5">
      <input
        type="file"
        accept={accept}
        disabled={uploading}
        onChange={onFileChange}
        className="block w-full text-xs text-muted file:mr-3 file:px-3 file:py-1.5 file:rounded-full file:border file:border-borderwarm file:bg-cream file:text-charcoal"
      />
      {currentPath && <p className="text-[11px] text-muted truncate">Current: {currentPath}</p>}
      {uploading && <p className="text-xs text-terracotta">Uploading...</p>}
      {error && <p className="text-xs text-terracotta">{error}</p>}
    </div>
  );
}
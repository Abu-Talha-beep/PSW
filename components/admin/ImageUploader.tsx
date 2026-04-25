'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Upload, X, Loader2 } from 'lucide-react';

interface ImageUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  maxFiles?: number;
  bucket?: string;
  folder?: string;
  label?: string;
}

export function ImageUploader({
  value,
  onChange,
  maxFiles = 5,
  bucket = 'images',
  folder = 'general',
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (value.length + files.length > maxFiles) {
      setError(`Maximum ${maxFiles} images allowed.`);
      return;
    }

    setIsUploading(true);
    setError(null);

    const newUrls: string[] = [];

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setError('Only image files are allowed.');
        continue;
      }

      const formData = new FormData();
      formData.append('file', file);
      formData.append('bucket', bucket);
      formData.append('folder', folder);

      try {
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: formData,
        });
        
        if (!res.ok) {
          throw new Error('Upload failed');
        }

        const data = await res.json();
        newUrls.push(data.url);
      } catch (err) {
        console.error('Error uploading:', err);
        setError('Failed to upload image.');
      }
    }

    if (newUrls.length > 0) {
      onChange([...value, ...newUrls]);
    }

    setIsUploading(false);
    // Reset input
    e.target.value = '';
  };

  const removeImage = (indexToRemove: number) => {
    onChange(value.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="space-y-4">
      {/* Previews */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {value.map((url, index) => (
            <div key={index} className="relative aspect-square border border-border bg-surface-alt group">
              <Image
                src={url}
                alt={`Uploaded image ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 p-1.5 bg-white text-black opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Button */}
      {value.length < maxFiles && (
        <div className="relative">
          <input
            type="file"
            id="image-upload"
            multiple
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileChange}
            disabled={isUploading}
          />
          <div className="w-full aspect-[3/1] sm:aspect-[4/1] border border-dashed border-border flex flex-col items-center justify-center bg-surface-alt/50 hover:bg-surface-alt transition-colors">
            {isUploading ? (
              <Loader2 className="w-6 h-6 text-muted animate-spin mb-2" />
            ) : (
              <Upload className="w-6 h-6 text-muted mb-2" />
            )}
            <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-muted">
              {isUploading ? 'Uploading...' : 'Click or drag images to upload'}
            </p>
            <p className="text-[10px] text-muted/60 mt-1">
              Max {maxFiles} files
            </p>
          </div>
        </div>
      )}

      {error && <p className="text-[11px] text-red-600 uppercase tracking-wide">{error}</p>}
    </div>
  );
}

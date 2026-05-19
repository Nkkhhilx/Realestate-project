"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, X, Image as ImageIcon, Check, AlertCircle } from "lucide-react";

interface UploadedImage {
  url: string;
  cloudinaryPublicId: string;
  isPrimary: boolean;
  order: number;
}

interface ImageUploaderProps {
  value: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
}

export function ImageUploader({ value, onChange }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    const newImages: UploadedImage[] = [...value];
    let hadError = false;

    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          setError(errData.error || "Upload failed. Please try again.");
          hadError = true;
          continue;
        }

        const data = await res.json();
        newImages.push({
          url: data.url,
          cloudinaryPublicId: data.publicId,
          isPrimary: newImages.length === 0,
          order: newImages.length,
        });
      } catch {
        setError("Upload failed. Please try again.");
        hadError = true;
      }
    }

    onChange(newImages);
    setUploading(false);

    if (hadError) {
      setTimeout(() => setError(null), 5000);
    }
  }

  function removeImage(index: number) {
    const updated = value.filter((_, i) => i !== index).map((img, i) => ({
      ...img,
      order: i,
    }));
    if (updated.length > 0 && !updated.some((img) => img.isPrimary)) {
      updated[0].isPrimary = true;
    }
    onChange(updated);
  }

  function setPrimary(index: number) {
    const updated = value.map((img, i) => ({
      ...img,
      isPrimary: i === index,
    }));
    onChange(updated);
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 rounded-md border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-500">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-velora-border bg-velora-bg p-8 transition-colors hover:border-velora-accent">
        {uploading ? (
          <div className="text-center">
            <Upload size={32} className="mx-auto animate-pulse text-velora-accent" />
            <p className="mt-2 text-sm text-velora-secondary">Uploading...</p>
          </div>
        ) : (
          <div className="text-center">
            <Upload size={32} className="mx-auto text-velora-secondary" />
            <p className="mt-2 text-sm font-medium text-velora-primary">
              Click to upload images
            </p>
            <p className="text-xs text-velora-secondary">
              PNG, JPG, WEBP up to 10MB each
            </p>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />
      </label>

      {value.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {value.map((img, index) => (
            <div
              key={img.cloudinaryPublicId}
              className="group relative aspect-square overflow-hidden rounded-lg border border-velora-border bg-velora-bg"
            >
              <Image
                src={img.url}
                alt={`Upload ${index + 1}`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                {!img.isPrimary && (
                  <button
                    type="button"
                    onClick={() => setPrimary(index)}
                    className="rounded-full bg-white/90 p-1.5 text-velora-primary transition hover:bg-white"
                    title="Set as primary"
                  >
                    <Check size={14} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="rounded-full bg-red-500/90 p-1.5 text-white transition hover:bg-red-500"
                  title="Remove"
                >
                  <X size={14} />
                </button>
              </div>
              {img.isPrimary && (
                <div className="absolute left-2 top-2 rounded-full bg-velora-accent px-2 py-0.5 text-xs font-semibold text-white">
                  Primary
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

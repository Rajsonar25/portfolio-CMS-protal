'use client';

import { useState } from 'react';
import { Upload, Loader2, FileCheck, X } from 'lucide-react';

interface FileUploadProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
}

export default function FileUpload({ label, value, onChange, accept = 'image/*' }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.success && data.url) {
        onChange(data.url);
      } else {
        setError(data.error || 'Failed to upload file');
      }
    } catch (err) {
      setError('Connection error during upload');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    onChange('');
    setError(null);
  };

  const isImage = accept.includes('image') && value;
  const isPdf = accept.includes('pdf') && value;

  return (
    <div className="space-y-1.5 w-full">
      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
        {label}
      </label>
      
      <div className="border border-dashed border-zinc-800 rounded-xl bg-zinc-950/40 p-4 flex flex-col items-center justify-center min-h-[140px] text-center relative group">
        {isUploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
            <span className="text-xs text-zinc-450">Uploading file...</span>
          </div>
        ) : value ? (
          <div className="w-full flex flex-col items-center gap-3">
            {isImage ? (
              <img
                src={value}
                alt={label}
                className="w-20 h-20 rounded-lg object-cover border border-zinc-800 shadow-inner"
              />
            ) : (
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center gap-2">
                <FileCheck className="w-5 h-5" />
                <span className="text-xs font-medium max-w-[150px] truncate">
                  {value.split('/').pop()}
                </span>
              </div>
            )}
            
            <button
              type="button"
              onClick={handleRemove}
              className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Remove
            </button>
          </div>
        ) : (
          <label className="cursor-pointer flex flex-col items-center gap-2.5 p-2 w-full h-full justify-center">
            <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors">
              <Upload className="w-4 h-4" />
            </div>
            <div className="space-y-0.5">
              <span className="text-xs font-semibold text-zinc-300 group-hover:text-white transition-colors block">
                Click to upload
              </span>
              <span className="text-[10px] text-zinc-500 block">
                {accept.includes('pdf') ? 'PDF up to 5MB' : 'PNG, JPG, SVG up to 2MB'}
              </span>
            </div>
            <input
              type="file"
              onChange={handleFileChange}
              accept={accept}
              className="hidden"
            />
          </label>
        )}

        {error && (
          <p className="text-[10px] text-red-500 mt-2 font-medium">{error}</p>
        )}
      </div>
    </div>
  );
}

'use client';
import { useCallback, useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResumeDropzoneProps {
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}

const ACCEPTED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export function ResumeDropzone({ file, onChange, error }: ResumeDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const f = files?.[0];
      if (!f) return;
      if (!ACCEPTED_TYPES.includes(f.type)) return;
      if (f.size > 5 * 1024 * 1024) return;
      onChange(f);
    },
    [onChange]
  );

  return (
    <div>
      {!file ? (
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors',
            isDragging ? 'border-brand-500 bg-brand-500/5' : 'border-surface-border hover:border-brand-500/50',
            error && 'border-accent-rose'
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient shadow-glow">
            <UploadCloud className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium">Drag & drop your resume, or click to browse</p>
            <p className="mt-1 text-xs text-[rgb(var(--muted))]">PDF or DOCX, up to 5MB</p>
          </div>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </label>
      ) : (
        <div className="flex items-center justify-between rounded-2xl border border-surface-border bg-surface-raised/60 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/15">
              <FileText className="h-5 w-5 text-brand-500" />
            </div>
            <div>
              <p className="text-sm font-medium">{file.name}</p>
              <p className="text-xs text-[rgb(var(--muted))]">{(file.size / 1024).toFixed(0)} KB</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="rounded-lg p-1.5 text-[rgb(var(--muted))] transition-colors hover:bg-white/5 hover:text-accent-rose"
            aria-label="Remove file"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {error && <p className="mt-1.5 text-xs text-accent-rose">{error}</p>}
    </div>
  );
}

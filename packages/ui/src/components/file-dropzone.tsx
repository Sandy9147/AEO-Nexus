'use client';

import * as React from 'react';
import { File as FileIcon, UploadCloud, X } from 'lucide-react';
import { cn } from '../lib/utils';

export interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSizeBytes?: number;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileDropzone({
  onFilesSelected,
  accept,
  multiple = false,
  maxSizeBytes = 25 * 1024 * 1024,
  label = 'Upload files',
  description = 'Drag and drop files here, or click to browse from your device.',
  disabled = false,
  className,
}: FileDropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const inputId = React.useId();
  const [isDragging, setIsDragging] = React.useState(false);
  const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  const handleIncoming = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    const incoming = Array.from(fileList);
    const oversized = incoming.find((f) => f.size > maxSizeBytes);
    if (oversized) {
      setError(`"${oversized.name}" exceeds the ${formatSize(maxSizeBytes)} size limit.`);
      return;
    }
    const next = multiple ? [...selectedFiles, ...incoming] : [incoming[0]];
    setSelectedFiles(next);
    onFilesSelected(next);
  };

  const removeFile = (idx: number) => {
    const next = selectedFiles.filter((_, i) => i !== idx);
    setSelectedFiles(next);
    onFilesSelected(next);
  };

  return (
    <div className={cn('space-y-3', className)}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-disabled={disabled}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (!disabled) handleIncoming(e.dataTransfer.files);
        }}
        className={cn(
          'rounded-2xl border-2 border-dashed p-6 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
          isDragging
            ? 'border-nexus-primary bg-nexus-light-teal'
            : 'border-nexus-border-strong bg-nexus-surface hover:border-nexus-primary/60 hover:bg-nexus-surface-hover',
          disabled && 'opacity-50 pointer-events-none',
        )}
      >
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            handleIncoming(e.target.files);
            e.target.value = '';
          }}
          className="sr-only"
        />
        <div className="mx-auto w-11 h-11 rounded-xl bg-nexus-mint/70 text-nexus-primary flex items-center justify-center mb-3">
          <UploadCloud className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-nexus-text">{label}</p>
        <p className="text-xs text-nexus-muted mt-1">{description}</p>
        <p className="text-[11px] text-nexus-muted mt-2">
          Max file size: {formatSize(maxSizeBytes)}
        </p>
      </div>

      {error && (
        <p role="alert" className="text-xs text-nexus-danger-text font-medium">
          {error}
        </p>
      )}

      {selectedFiles.length > 0 && (
        <ul className="space-y-1.5" aria-label="Selected files">
          {selectedFiles.map((file, idx) => (
            <li
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between gap-2 rounded-lg border border-nexus-border bg-nexus-surface px-3 py-2 text-xs"
            >
              <span className="flex items-center gap-2 min-w-0">
                <FileIcon className="w-4 h-4 text-nexus-primary shrink-0" aria-hidden="true" />
                <span className="font-medium text-nexus-text truncate">{file.name}</span>
                <span className="text-nexus-muted shrink-0">({formatSize(file.size)})</span>
              </span>
              <button
                type="button"
                onClick={() => removeFile(idx)}
                aria-label={`Remove ${file.name}`}
                className="p-1 rounded text-nexus-muted hover:text-nexus-danger-text hover:bg-nexus-danger-muted transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

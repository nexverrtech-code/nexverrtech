import { useId, useRef } from 'react';
import { Paperclip, X } from 'lucide-react';
import { ACCEPTED_EXTENSIONS, MAX_FILES, MAX_FILE_BYTES, attachmentProblem } from './inquirySchema';

interface FileFieldProps {
  files: File[];
  onChange: (files: File[], problem: string | null) => void;
  error: string | null;
}

const size = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Attachments. Rendered only when a server endpoint can receive them. */
export function FileField({ files, onChange, error }: FileFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);

  const add = (list: FileList | null) => {
    if (!list?.length) return;
    const next = [...files, ...Array.from(list)];
    const problem = attachmentProblem(next);
    onChange(problem ? files : next, problem);
    if (input.current) input.current.value = '';
  };

  return (
    <div>
      <p id={`${id}-label`} className="font-medium">
        Files <span className="ml-1 text-[0.9375rem] font-normal text-ink-faint">optional</span>
      </p>
      <p id={`${id}-hint`} className="text-[0.9375rem] text-ink-muted">
        Up to {MAX_FILES} files, {size(MAX_FILE_BYTES)} in total. PDF, Word, Excel or images.
      </p>
      {files.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-2">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-4 border-b border-hairline py-1.5">
              <span className="min-w-0 truncate">
                {file.name} <span className="nx-num text-ink-faint">{size(file.size)}</span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => onChange(files.filter((_, item) => item !== index), null)}
                className="grid h-11 w-11 place-items-center text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {files.length < MAX_FILES ? (
        <label className="nx-fold-sm mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 border border-dashed border-violet/60 bg-white px-4 font-medium text-violet-deep focus-within:ring-4 focus-within:ring-violet/20 hover:border-violet">
          <Paperclip className="h-4 w-4" aria-hidden="true" />
          Add a file
          <input
            ref={input}
            type="file"
            multiple
            accept={ACCEPTED_EXTENSIONS.map((ext) => `.${ext}`).join(',')}
            aria-describedby={`${id}-hint`}
            className="sr-only"
            onChange={(event) => add(event.target.files)}
          />
        </label>
      ) : null}
      {error ? (
        <p role="alert" className="mt-2 text-[0.9375rem] font-medium text-[#a01f18]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

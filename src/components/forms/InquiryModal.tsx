import { useId } from 'react';
import { X } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { InquiryForm } from './InquiryForm';
import { closeInquiry, useInquiryState } from '@/context/inquiry';

export default function InquiryModal() {
  const { isOpen, presetService } = useInquiryState();
  const titleId = useId();

  return (
    <Dialog
      open={isOpen}
      onClose={closeInquiry}
      labelledBy={titleId}
      className="nx-fold mx-auto mb-0 mt-auto max-h-[92dvh] w-full max-w-2xl overflow-y-auto bg-pearl p-0 sm:my-auto"
    >
      <div className="px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:p-10">
        <div className="mb-7 flex items-start justify-between gap-6">
          <div>
            <h2 id={titleId} className="text-[clamp(1.5rem,1.2rem+1.4vw,2.125rem)] leading-tight">
              Tell us what you want to build
            </h2>
            <p className="mt-2 text-ink-muted">A few sentences are enough. You do not need a specification.</p>
          </div>
          <button
            type="button"
            onClick={closeInquiry}
            aria-label="Close enquiry form"
            className="nx-fold-sm grid h-11 w-11 shrink-0 place-items-center border border-hairline bg-white text-ink transition-colors hover:border-violet"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <InquiryForm key={presetService ?? 'any'} presetService={presetService} source="modal" />
      </div>
    </Dialog>
  );
}

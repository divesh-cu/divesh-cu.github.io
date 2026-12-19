import { Modal } from 'reactstrap';
import { Icon } from '@/components/Icon';
import { RequestDemoForm } from '@/components/RequestDemoForm';

interface RequestDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (reference: string) => void;
}

export function RequestDemoModal({
  isOpen,
  onClose,
  onSuccess,
}: RequestDemoModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      toggle={onClose}
      size="lg"
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-header">
        <div>
          <span className="eyebrow">Explore the platform</span>
          <h2 className="mt-3 font-sans text-xl font-semibold tracking-tight text-brand-navy sm:text-2xl">
            Request a Demo
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
            Tell us about your organization and the radiology workflows you
            would like to explore.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close demo request form"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-ink transition-colors hover:bg-brand-100"
        >
          <Icon name="bi-x-lg" />
        </button>
      </div>
      <div className="modal-body">
        <RequestDemoForm onSuccess={onSuccess} />
      </div>
    </Modal>
  );
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Modal } from 'reactstrap';
import { Icon } from '@/components/Icon';
import { ContactForm } from '@/components/ContactForm';
import { RequestDemoModal } from '@/components/RequestDemoModal';

interface EnquiryContextValue {
  openEnquiry: (service?: string) => void;
  openDemoRequest: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return ctx;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialService, setInitialService] = useState<string | undefined>(undefined);
  const [formVersion, setFormVersion] = useState(0);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoFormVersion, setDemoFormVersion] = useState(0);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (!notification) return;
    const timeout = window.setTimeout(() => setNotification(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [notification]);

  const open = useCallback((service?: string) => {
    setInitialService(service);
    setFormVersion((version) => version + 1);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);
  const openDemoRequest = useCallback(() => {
    setDemoFormVersion((version) => version + 1);
    setIsDemoOpen(true);
  }, []);
  const closeDemoRequest = useCallback(() => setIsDemoOpen(false), []);

  const value = useMemo(
    () => ({ openEnquiry: open, openDemoRequest }),
    [open, openDemoRequest],
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <Modal
        isOpen={isOpen}
        toggle={close}
        size="lg"
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow">Partnership Enquiry</span>
            <h3 className="mt-3 font-display text-xl font-extrabold text-brand-navy sm:text-2xl">
              Start a conversation with our team
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
              Tell us about your reporting requirements and we&apos;ll get back to you.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close enquiry form"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-ink transition-colors hover:bg-brand-100"
          >
            <Icon name="bi-x-lg" />
          </button>
        </div>
        <div className="modal-body">
          <ContactForm
            key={formVersion}
            variant="compact"
            initialService={initialService}
            onSuccess={(reference) => {
              close();
              setNotification(`Your enquiry was sent. Reference: ${reference}`);
            }}
          />
        </div>
      </Modal>
      <RequestDemoModal
        key={demoFormVersion}
        isOpen={isDemoOpen}
        onClose={closeDemoRequest}
        onSuccess={(reference) => {
          closeDemoRequest();
          setNotification(
            `Your demo request was sent. Reference: ${reference}`,
          );
        }}
      />
      {notification && (
        <div className="fixed right-4 top-4 z-[1100] w-[calc(100%-2rem)] max-w-sm">
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-white p-4 text-brand-ink shadow-xl shadow-brand-navy/10"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <Icon name="bi-check-lg" />
            </span>
            <p className="flex-1 text-sm leading-relaxed">{notification}</p>
            <button
              type="button"
              onClick={() => setNotification(null)}
              aria-label="Dismiss notification"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-brand-muted transition-colors hover:bg-brand-50 hover:text-brand-ink"
            >
              <Icon name="bi-x-lg" />
            </button>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
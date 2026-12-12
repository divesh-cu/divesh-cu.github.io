import { contact } from '@/data/contact';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { useEnquiry } from '@/components/EnquiryModal';

export function CTASection() {
  const { openEnquiry, openDemoRequest } = useEnquiry();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-green to-brand-dark py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-bg opacity-[0.08] invert"
      />
      <div className="container-px relative">
        <Reveal>
          <div className="flex flex-col items-center gap-8 text-center">
            <span className="eyebrow border-white/15 bg-white/10 text-teal-200">
              Let&apos;s work together
            </span>
            <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Ready to extend your radiology reporting coverage?
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-teal-50/85 sm:text-lg">
              Partner with Purvanchal Teleradiology Services for dependable,
              round-the-clock reporting support tailored to your institution.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={openDemoRequest}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-dark shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
              >
                Request a Demo
                <Icon name="bi-arrow-right" />
              </button>
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="btn-ghost"
              >
                Partner With Us
                <Icon name="bi-arrow-right" />
              </button>
              <a
                href={`tel:${contact.phones[0].tel}`}
                className="btn-ghost"
                aria-label={`Call us on ${contact.phones[0].display}`}
              >
                <Icon name="bi-telephone-fill" />
                {contact.phones[0].display}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
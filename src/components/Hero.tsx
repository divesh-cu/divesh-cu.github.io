import { useState } from 'react';
import { Icon } from '@/components/Icon';
import { useEnquiry } from '@/components/EnquiryModal';
import { Reveal } from '@/components/Reveal';
import { contact } from '@/data/contact';

const trustItems = [
  '24×7 Support',
  'Night Reporting',
  'Second Opinions',
  'Subspecialty Expertise',
];

export function Hero() {
  const { openEnquiry } = useEnquiry();
  const [selectedService, setSelectedService] = useState('');

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-brand-mist to-white pb-20 pt-36 sm:pt-40 lg:pb-24 lg:pt-44"
    >
      <div className="pointer-events-none absolute inset-0 hero-grid-bg opacity-70" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="hero-orb-primary pointer-events-none absolute -right-48 -top-16 h-[620px] w-[620px] animate-drift rounded-full bg-gradient-to-br from-blue-200/70 via-brand-100 to-brand-50 opacity-70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="hero-orb-secondary pointer-events-none absolute -bottom-64 -left-40 h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-brand-100/70 to-white opacity-80 blur-3xl"
      />

      <div className="container-px relative">
        <div className="mx-auto max-w-5xl lg:mx-0">
          <Reveal>
            <span className="eyebrow">
              <Icon name="bi-broadcast-pin" className="text-sm" />
              Teleradiology for healthcare institutions
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-7 max-w-4xl font-sans text-4xl font-medium leading-[1.08] tracking-[-0.045em] text-brand-navy sm:text-5xl lg:text-[4.25rem]">
              Expert radiology reporting.
              <br className="hidden sm:block" />{' '}
              <span className="text-brand-green">Anytime. Anywhere.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg lg:text-xl">
              Reliable teleradiology services for hospitals, diagnostic centres
              and healthcare institutions — backed by experienced radiology
              expertise and round-the-clock coverage.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <form
              className="mt-9 flex max-w-2xl flex-col gap-2 rounded-[1.5rem] border border-brand-200/80 bg-white/80 p-2 shadow-lift backdrop-blur sm:flex-row sm:items-center sm:rounded-full sm:pl-5"
              onSubmit={(event) => {
                event.preventDefault();
                openEnquiry(selectedService || undefined);
              }}
            >
              <Icon
                name="bi-search"
                className="ml-1 hidden text-lg text-brand-400 sm:block"
              />
              <label className="sr-only" htmlFor="hero-service">
                Choose a reporting service
              </label>
              <select
                id="hero-service"
                value={selectedService}
                onChange={(event) => setSelectedService(event.target.value)}
                className="min-w-0 flex-1 rounded-full border-0 bg-transparent px-3 py-3 text-sm text-brand-ink outline-none focus:ring-0 sm:py-2"
              >
                <option value="">What radiology support do you need?</option>
                {contact.enquiryServices.map((service) => (
                  <option key={service.value} value={service.value}>
                    {service.label}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn-primary shrink-0">
                Get service details
                <Icon name="bi-arrow-right" />
              </button>
            </form>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-brand-ink/70 sm:text-sm">
              {trustItems.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Icon name="bi-check-circle-fill" className="text-brand-green" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={390}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="btn-secondary"
              >
                Partner With Us
                <Icon name="bi-arrow-up-right" />
              </button>
              <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50">
                Explore our services
                <Icon name="bi-arrow-down" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
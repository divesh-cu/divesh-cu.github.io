import { useState } from 'react';
import { Icon } from '@/components/Icon';
import { useEnquiry } from '@/components/EnquiryModal';
import { HeroImagingAnimation } from '@/components/HeroImagingAnimation';
import { Reveal } from '@/components/Reveal';
import { contact } from '@/data/contact';

const trustItems = [
  '24×7 Support',
  'Night Reporting',
  'Second Opinions',
  'Subspecialty Expertise',
];

export function Hero() {
  const { openEnquiry, openDemoRequest } = useEnquiry();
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
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">
                <Icon name="bi-stars" className="text-sm" />
                AI-assisted radiology · human-led care
              </span>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-7 font-sans text-4xl font-medium leading-[1.08] tracking-[-0.045em] text-brand-navy sm:text-5xl lg:text-[3.75rem]">
                Radiology, <span className="text-brand-green">augmented by AI.</span>{' '}
                Guided by expert radiologists.
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
                Explore how AI-assisted image analysis can support faster,
                more connected radiology workflows—while qualified
                professionals remain responsible for clinical decisions.
              </p>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={openDemoRequest}
                  className="btn-primary"
                >
                  Request a Demo
                  <Icon name="bi-arrow-right" />
                </button>
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="btn-secondary"
                >
                  Partner With Us
                  <Icon name="bi-arrow-up-right" />
                </button>
              </div>
            </Reveal>

            <Reveal delay={310}>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-brand-ink/70 sm:text-sm">
                {trustItems.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Icon name="bi-check-circle-fill" className="text-brand-green" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={370}>
              <form
                className="mt-8 flex max-w-xl flex-col gap-2 rounded-[1.5rem] border border-brand-200/80 bg-white/80 p-2 shadow-card backdrop-blur sm:flex-row sm:items-center sm:rounded-full sm:pl-5"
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
                <button type="submit" className="btn-secondary shrink-0">
                  Service details
                  <Icon name="bi-arrow-right" />
                </button>
              </form>
            </Reveal>
          </div>

          <Reveal delay={160} className="relative mx-auto w-full max-w-2xl">
            <HeroImagingAnimation />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
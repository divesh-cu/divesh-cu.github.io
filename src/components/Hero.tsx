import { images } from '@/data/images';
import { Icon } from '@/components/Icon';
import { useEnquiry } from '@/components/EnquiryModal';
import { Reveal } from '@/components/Reveal';

const trustItems = [
  '24×7 Support',
  'Night Reporting',
  'Second Opinions',
  'Subspecialty Expertise',
];

export function Hero() {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-brand-mist to-white pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 hero-grid-bg" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] animate-drift rounded-full bg-gradient-to-br from-brand-100 to-brand-50 opacity-70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-brand-50 to-teal-50/40 opacity-80 blur-3xl"
      />

      <div className="container-px relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">
                <Icon name="bi-radioactive" className="text-sm" />
                Teleradiology for healthcare institutions
              </span>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-navy sm:text-5xl lg:text-[3.6rem]">
                Expert Radiology Reporting.{' '}
                <span className="text-brand-green">Anytime. Anywhere.</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
                Reliable teleradiology services for hospitals, diagnostic
                centres and healthcare institutions — backed by experienced
                radiology expertise and round-the-clock coverage.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="btn-primary"
                >
                  Partner With Us
                  <Icon name="bi-arrow-right" />
                </button>
                <a href="#services" className="btn-secondary">
                  Explore Our Services
                </a>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-brand-ink/70">
                {trustItems.map((item, index) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="mx-1 text-brand-300"
                      >
                        &bull;
                      </span>
                    )}
                    <Icon
                      name="bi-check-circle-fill"
                      className="text-brand-green"
                    />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={400}>
              <p className="mt-4 text-xs leading-relaxed text-brand-muted/80">
                Accuracy of 99.5% as stated in the company&apos;s own material.
                Contact us to learn more.
              </p>
            </Reveal>
          </div>

          <Reveal delay={220} className="relative">
            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-lift">
                <img
                  src={images.heroMri.src}
                  alt={images.heroMri.alt}
                  width={images.heroMri.width}
                  height={images.heroMri.height}
                  loading="eager"
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 via-transparent to-transparent"
                />
              </div>

              <div className="absolute -left-3 top-8 rounded-2xl border border-brand-100 bg-white/95 p-4 shadow-lift backdrop-blur sm:-left-6 sm:top-12">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                    <Icon name="bi-alarm-fill" className="text-xl" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold text-brand-navy">
                      24×7 ×365
                    </p>
                    <p className="text-xs text-brand-muted">Coverage</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 right-4 rounded-2xl border border-brand-100 bg-white/95 p-4 shadow-lift backdrop-blur sm:right-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                    <Icon name="bi-shield-fill-check" className="text-xl" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold text-brand-navy">
                      99.5%*
                    </p>
                    <p className="text-xs text-brand-muted">
                      Accuracy (as stated)
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 left-6 hidden items-center gap-2 rounded-full border border-brand-100 bg-white px-4 py-2 shadow-card sm:flex">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-green" />
                </span>
                <span className="text-xs font-semibold text-brand-ink">
                  Reporting available — day &amp; night
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
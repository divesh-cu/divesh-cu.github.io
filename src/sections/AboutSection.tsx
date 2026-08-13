import { images } from '@/data/images';
import { contact } from '@/data/contact';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';

const focusPoints = [
  'Reliable, consistent reporting',
  'Timely turnaround',
  'Night and emergency coverage',
  'Expert second opinions',
  'Subspecialty expertise',
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-brand-mist py-16 sm:py-20 lg:py-28">
      <div className="container-px">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="A dedicated radiology partner for healthcare institutions"
            />
            <Reveal delay={100}>
              <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
                Purvanchal Teleradiology Services Pvt. Ltd. provides
                comprehensive teleradiology services to healthcare institutions,
                with a focus on reliable reporting, timely turnaround, night and
                emergency coverage, second opinions, and subspecialty expertise.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {focusPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm font-medium text-brand-ink/85"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-green">
                      <Icon name="bi-check-lg" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green to-brand-teal text-white">
                  <Icon name="bi-building-fill-check" className="text-xl" />
                </span>
                <div>
                  <p className="font-display text-[15px] font-bold text-brand-navy">
                    Associated with {contact.associatedCentre}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                    Our services are closely connected with the Purvanchal
                    Diagnostic Centre, supporting a full pathway from imaging to
                    expert reporting. Contact us to learn more about how we can
                    work together.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="relative">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-brand-100 shadow-lift">
                <img
                  src={images.aboutWorkstation.src}
                  alt={images.aboutWorkstation.alt}
                  width={images.aboutWorkstation.width}
                  height={images.aboutWorkstation.height}
                  loading="lazy"
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-navy/40 via-transparent to-transparent"
                />
              </div>
              <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-brand-100 bg-white px-5 py-3.5 shadow-lift sm:left-8">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-green" />
                </span>
                <span className="text-sm font-semibold text-brand-ink">
                  24×7 ×365 reporting support
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
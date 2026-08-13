import { images } from '@/data/images';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';

const valuePoints = [
  'Hospitals can access radiology expertise remotely',
  'Healthcare institutions can extend reporting coverage',
  'Night and weekend cases can be supported',
  'Second opinions can be obtained',
  'Subspecialist expertise can be accessed when required',
  'Institutions can improve continuity of reporting',
];

export function WhatIsTeleradiologySection() {
  return (
    <section id="what-is-teleradiology" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-28">
      <div className="container-px">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-brand-100 shadow-card">
                <img
                  src={images.aboutScan.src}
                  alt={images.aboutScan.alt}
                  width={images.aboutScan.width}
                  height={images.aboutScan.height}
                  loading="lazy"
                  className="h-[300px] w-full object-cover sm:h-[380px] lg:h-[440px]"
                />
              </div>
              <div className="absolute -bottom-6 -right-3 hidden items-center gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-lift sm:flex lg:-right-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                  <Icon name="bi-broadcast-pin" className="text-xl" />
                </span>
                <div>
                  <p className="font-display text-sm font-extrabold text-brand-navy">
                    Remote interpretation
                  </p>
                  <p className="text-xs text-brand-muted">
                    Images routed to expert radiologists
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Understanding Teleradiology"
              title="What is teleradiology?"
            />
            <Reveal delay={100}>
              <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
                Teleradiology enables medical images to be securely transmitted
                to qualified radiologists who can review and interpret them
                remotely.
              </p>
              <p className="mt-4 text-base leading-relaxed text-brand-muted">
                For healthcare institutions, this means radiology expertise can
                be accessed without the constraints of location or working
                hours.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <ul className="mt-7 space-y-3">
                {valuePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] font-medium text-brand-ink/85"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-green">
                      <Icon name="bi-check-lg" className="text-sm" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
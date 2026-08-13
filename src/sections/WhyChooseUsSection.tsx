import { differentiators } from '@/data/differentiators';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="scroll-mt-24 bg-brand-mist py-16 sm:py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built around reliability, speed and expertise"
          description="Everything we do is designed to help healthcare institutions deliver confident, timely imaging decisions."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 90} className="h-full">
              <div className="card-hover flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-green">
                  <Icon name={item.icon} className="text-2xl" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
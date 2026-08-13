import { processSteps, processNote } from '@/data/process';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="How It Works"
          title="A straightforward reporting workflow"
          description="From imaging performed at your centre to a completed report — a clear, dependable path."
        />
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-10 hidden h-px lg:block"
            style={{
              background:
                'linear-gradient(90deg, transparent, #b3e6d8 12%, #b3e6d8 88%, transparent)',
            }}
          />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 110}>
                <li className="relative flex h-full flex-col">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-brand-100 bg-white shadow-card">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                      <Icon name={step.icon} className="text-2xl" />
                    </span>
                    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-green font-display text-xs font-bold text-white shadow-card">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-brand-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal delay={120}>
          <p className="mt-10 rounded-2xl border border-brand-100 bg-brand-50 px-5 py-4 text-center text-sm leading-relaxed text-brand-ink/70">
            {processNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
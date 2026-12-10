import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { aiBenefits } from '@/data/network';

export function AIBenefitsSection() {
  return (
    <section
      id="ai-benefits"
      className="scroll-mt-24 bg-brand-mist py-20 sm:py-24 lg:py-28"
    >
      <div className="container-px">
        <SectionHeading
          eyebrow="Human-Led, AI-Assisted"
          title="How AI can support better radiology workflows"
          description="Thoughtfully applied AI can support medical imaging teams—from prioritizing studies to reducing repetitive steps—while clinical decisions stay with qualified professionals."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aiBenefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={(index % 3) * 70} className="h-full">
              <article className="card-hover flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-card sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-green">
                  <Icon name={benefit.icon} className="text-2xl" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-brand-navy">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-muted">
                  {benefit.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-brand-muted">
          AI-assisted tools are intended to support—not replace—professional
          radiologist review and clinical judgement.
        </p>
      </div>
    </section>
  );
}

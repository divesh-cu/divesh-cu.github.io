import { subspecialties, subspecialtyNote } from '@/data/subspecialties';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { useEnquiry } from '@/components/EnquiryModal';

export function SubspecialtySection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="subspecialty"
      className="scroll-mt-24 overflow-hidden bg-brand-navy py-16 sm:py-20 lg:py-28"
    >
      <div className="container-px relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(900px 400px at 10% -10%, rgba(0,168,137,0.18), transparent 60%)',
          }}
        />
        <div className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Subspecialty Expertise"
            title="Specialised expertise for complex cases"
            description="When a case calls for deeper experience, we can bring the right subspecialist perspective."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {subspecialties.map((item, index) => (
              <Reveal key={item.title} delay={index * 110} className="h-full">
                <div className="card-hover flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm hover:border-brand-teal/40 hover:bg-white/[0.1]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal/15 text-brand-teal">
                    <Icon name={item.icon} className="text-2xl" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-teal-50/70">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={140}>
            <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-6 sm:flex-row">
              <p className="max-w-xl text-sm leading-relaxed text-teal-50/80">
                {subspecialtyNote}
              </p>
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="btn-ghost shrink-0"
              >
                Request Subspecialty Details
                <Icon name="bi-arrow-right" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
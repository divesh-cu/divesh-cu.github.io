import { highlights } from '@/data/highlights';
import { HighlightCard } from '@/components/HighlightCard';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

export function HighlightsSection() {
  return (
    <section id="highlights" className="relative overflow-hidden bg-brand-navy py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(1100px 420px at 85% -10%, rgba(0,168,137,0.22), transparent 60%), radial-gradient(900px 400px at -10% 110%, rgba(18,52,91,0.6), transparent 55%)',
        }}
      />
      <div className="container-px relative">
        <SectionHeading
          tone="dark"
          eyebrow="What We Offer"
          title="Radiology support, whenever your institution needs it"
          description="A complete support layer for hospitals, diagnostic centres and clinics — engineered for fast, consistent and dependable reporting."
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {highlights.map((item, index) => (
            <Reveal key={item.title} delay={(index % 5) * 70} className="h-full">
              <HighlightCard
                title={item.title}
                description={item.description}
                icon={item.icon}
                tone="dark"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
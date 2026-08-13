import { services } from '@/data/services';
import { ServiceCard } from '@/components/ServiceCard';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { useEnquiry } from '@/components/EnquiryModal';

export function ServicesSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Our Services & Specialties"
          title="Comprehensive teleradiology solutions"
          description="Providing comprehensive, state-of-the-art teleradiology services that healthcare institutions need."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 90} className="h-full">
              <ServiceCard
                service={service}
                onEnquire={(selected) => openEnquiry(selected.enquiryValue)}
              />
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-10 text-center text-sm leading-relaxed text-brand-muted">
            Have a specific reporting requirement?{' '}
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="font-semibold text-brand-green underline-offset-4 hover:underline"
            >
              Request service details
            </button>{' '}
            — our team will confirm availability and timelines directly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
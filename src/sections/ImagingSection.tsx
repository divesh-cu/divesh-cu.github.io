import { imagingModalities, imagingFeesNote } from '@/data/imaging';
import { ImagingCard } from '@/components/ImagingCard';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { useEnquiry } from '@/components/EnquiryModal';

export function ImagingSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="imaging" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Imaging Modalities"
          title="Reporting across a wide range of examinations"
          description="Radiology reporting support covering MRI, CT and X-ray examinations."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {imagingModalities.map((modality, index) => (
            <Reveal key={modality.id} delay={index * 100} className="h-full">
              <ImagingCard modality={modality} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-green to-brand-dark">
            <div className="flex flex-col items-center justify-between gap-6 p-8 sm:flex-row sm:p-10">
              <div className="flex items-start gap-4">
                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white sm:flex">
                  <Icon name="bi-cash-coin" className="text-2xl" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Professional fees available on request
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-teal-50/85">
                    {imagingFeesNote}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-dark shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
              >
                Request Service Details
                <Icon name="bi-arrow-right" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
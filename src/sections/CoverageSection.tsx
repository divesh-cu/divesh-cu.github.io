import { images } from '@/data/images';
import { contact } from '@/data/contact';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';
import { useEnquiry } from '@/components/EnquiryModal';

const coverageItems = [
  { label: '24×7 Support', icon: 'bi-clock-fill' },
  { label: 'Night Reporting', icon: 'bi-moon-fill' },
  { label: 'Emergency Coverage', icon: 'bi-exclamation-octagon-fill' },
  { label: 'Weekend Service', icon: 'bi-calendar2-week-fill' },
  { label: 'Vacation Coverage', icon: 'bi-airplane-engines-fill' },
  { label: 'Out-of-Hours Reporting', icon: 'bi-clock-history' },
];

export function CoverageSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="coverage"
      className="scroll-mt-24 overflow-hidden bg-gradient-to-br from-brand-dark via-brand-green to-brand-teal py-16 sm:py-20 lg:py-28"
    >
      <div className="container-px relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(800px 400px at 100% 0%, rgba(255,255,255,0.10), transparent 60%)',
          }}
        />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              tone="dark"
              align="left"
              eyebrow="24×7 Coverage"
              title="Radiology support when you need it"
              description="Comprehensive radiology reporting available 24×7, 365 days a year — so your institution always has reporting coverage, whenever it is needed."
            />
            <Reveal delay={120}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {coverageItems.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm font-semibold text-white backdrop-blur-sm"
                  >
                    <Icon name={item.icon} className="shrink-0 text-teal-200" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => openEnquiry()} className="btn-ghost">
                  <Icon name="bi-chat-dots-fill" />
                  Talk to Our Team
                </button>
                <a
                  href={`tel:${contact.phones[0].tel}`}
                  className="btn-ghost"
                  aria-label={`Call us on ${contact.phones[0].display}`}
                >
                  <Icon name="bi-telephone-fill" />
                  {contact.phones[0].display}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="relative hidden sm:block">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 shadow-lift">
              <img
                src={images.coverageMri.src}
                alt={images.coverageMri.alt}
                width={images.coverageMri.width}
                height={images.coverageMri.height}
                loading="lazy"
                className="h-[420px] w-full object-cover lg:h-[480px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-6 left-6">
                <p className="font-display text-5xl font-extrabold tracking-tight text-white">
                  24×7
                </p>
                <p className="mt-1 text-sm font-medium text-teal-100">
                  ×365 reporting coverage
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
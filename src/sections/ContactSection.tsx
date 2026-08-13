import { contact } from '@/data/contact';
import { SectionHeading } from '@/components/SectionHeading';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
import { Icon } from '@/components/Icon';

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-brand-mist py-16 sm:py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Talk to our team about partnership"
          description="Whether you need reporting coverage, second opinions or subspecialty support — we&apos;re here to help."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div className="space-y-4">
            <Reveal>
              <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-card">
                <h3 className="font-display text-lg font-bold text-brand-navy">
                  Call us
                </h3>
                <p className="mt-1 text-sm text-brand-muted">
                  Available around the clock for partnership enquiries.
                </p>
                <div className="mt-5 space-y-3">
                  {contact.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="flex items-center gap-4 rounded-xl border border-brand-100 bg-brand-mist/60 px-4 py-3.5 transition-colors hover:border-brand-300 hover:bg-brand-50"
                      aria-label={`Call ${contact.businessName} on ${phone.display}`}
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                        <Icon name="bi-telephone-fill" className="text-xl" />
                      </span>
                      <span>
                        <span className="block font-display text-base font-bold text-brand-navy">
                          {phone.display}
                        </span>
                        <span className="block text-xs text-brand-muted">
                          Tap to call
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
                <div className="mt-4 border-t border-brand-50 pt-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-brand-muted">
                    Contact Person
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-brand-navy">
                    {contact.contactPerson}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <a
                href={`mailto:${contact.email}`}
                className="group flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-card transition-colors hover:border-brand-300"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                  <Icon name="bi-envelope-fill" className="text-xl" />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold text-brand-navy">
                    Email us
                  </span>
                  <span className="mt-1 block break-all text-sm text-brand-muted group-hover:text-brand-green">
                    {contact.email}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                    <Icon name="bi-geo-alt-fill" className="text-xl" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-brand-navy">
                      Visit us
                    </h3>
                    <address className="mt-2 text-sm not-italic leading-relaxed text-brand-muted">
                      {contact.address.line1},
                      <br />
                      {contact.address.line2},
                      <br />
                      {contact.address.line3},
                      <br />
                      {contact.address.city}
                    </address>
                    <a
                      href={contact.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-dark"
                    >
                      <Icon name="bi-box-arrow-up-right" />
                      View Location
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                  <Icon name="bi-alarm-fill" className="text-xl" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-navy">
                    {contact.hours}
                  </h3>
                  <p className="mt-0.5 text-sm text-brand-muted">
                    Reporting support, all year round
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-card sm:p-9">
              <h3 className="font-display text-xl font-bold text-brand-navy sm:text-2xl">
                Request a consultation
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                Fill in a few details and our team will get back to you about
                how we can support your institution.
              </p>
              <ContactForm className="mt-6" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
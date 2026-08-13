import { contact } from '@/data/contact';
import { footerLinks } from '@/data/navigation';
import { services } from '@/data/services';
import { site } from '@/data/config';
import { Logo } from '@/components/Logo';
import { Icon } from '@/components/Icon';

export function Footer() {
  return (
    <footer className="bg-brand-navy text-teal-50/70">
      <div className="container-px pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Professional teleradiology reporting and radiology support for
              healthcare institutions.
            </p>
            <p className="mt-4 text-xs text-teal-50/50">
              Associated with {contact.associatedCentre}.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm transition-colors hover:text-brand-teal"
                  >
                    <Icon name="bi-chevron-right" className="text-xs text-brand-teal" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services list">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5">
              {services.map((service) => (
                <li key={service.number}>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 text-sm transition-colors hover:text-brand-teal"
                  >
                    <Icon name="bi-chevron-right" className="text-xs text-brand-teal" />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {contact.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-teal"
                    aria-label={`Call on ${phone.display}`}
                  >
                    <Icon name="bi-telephone-fill" className="text-brand-teal" />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-start gap-2.5 break-all transition-colors hover:text-brand-teal"
                >
                  <Icon name="bi-envelope-fill" className="mt-0.5 shrink-0 text-brand-teal" />
                  {contact.email}
                </a>
              </li>
              <li>
                <span className="inline-flex items-start gap-2.5">
                  <Icon name="bi-geo-alt-fill" className="mt-0.5 shrink-0 text-brand-teal" />
                  <span>
                    {contact.address.line1}, {contact.address.line2},{' '}
                    {contact.address.line3}.
                    <br />
                    {contact.address.city}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-teal-50/50">
            © 2026 {contact.businessName}. All rights reserved.
          </p>
          <p className="text-xs text-teal-50/50">
            {site.locationCity}
          </p>
        </div>
      </div>
    </footer>
  );
}
import { useEffect, useState } from 'react';
import { Collapse, Nav, Navbar, NavbarToggler, NavItem } from 'reactstrap';
import { cn } from '@/utils/cn';
import { navigation } from '@/data/navigation';
import { Logo } from '@/components/Logo';
import { Icon } from '@/components/Icon';

interface NavbarProps {
  onPartnerClick: () => void;
}

export function SiteNavbar({ onPartnerClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[1000] transition-all duration-300',
        scrolled || isOpen
          ? 'border-b border-brand-100 bg-white/90 shadow-[0_4px_20px_rgba(23,33,43,0.06)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Navbar
        light
        expand="lg"
        container={false}
        className={cn(
          'container-px transition-all duration-300',
          scrolled ? 'py-2.5' : 'py-4 lg:py-5',
        )}
      >
        <div className="flex w-full items-center justify-between gap-4">
          <Logo compact={isOpen} tone="dark" />

          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-[15px] font-medium text-brand-ink/80 transition-colors hover:bg-brand-50 hover:text-brand-green"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919369061397"
              className="hidden items-center gap-2 rounded-xl border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50 md:inline-flex lg:hidden xl:inline-flex"
              aria-label="Call Purvanchal Teleradiology on 9369061397"
            >
              <Icon name="bi-telephone-fill" className="text-brand-green" />
              <span>9369061397</span>
            </a>

            <button
              type="button"
              onClick={onPartnerClick}
              className="hidden rounded-xl bg-brand-green px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lift sm:inline-flex"
            >
              Partner With Us
            </button>

            <NavbarToggler
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-200 bg-white p-0 text-brand-navy lg:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                {isOpen ? (
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </NavbarToggler>
          </div>
        </div>

        <Collapse
          isOpen={isOpen}
          navbar
          className="lg:!hidden"
        >
          <Nav
            navbar
            className="mt-4 gap-1 border-t border-brand-100 pt-4 lg:hidden"
          >
            {navigation.map((item) => (
              <NavItem key={item.label}>
                <a
                  href={item.href}
                  onClick={close}
                  className="block rounded-lg px-3.5 py-2.5 text-[15px] font-medium text-brand-ink/85 transition-colors hover:bg-brand-50 hover:text-brand-green"
                >
                  {item.label}
                </a>
              </NavItem>
            ))}
            <NavItem className="mt-2">
              <button
                type="button"
                onClick={() => {
                  close();
                  onPartnerClick();
                }}
                className="w-full rounded-xl bg-brand-green px-5 py-3 text-center text-sm font-semibold text-white shadow-card transition-colors hover:bg-brand-dark"
              >
                Partner With Us
              </button>
            </NavItem>
          </Nav>
        </Collapse>
      </Navbar>
    </header>
  );
}
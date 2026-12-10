import { useEffect, useState } from 'react';
import { Collapse, Nav, Navbar, NavbarToggler, NavItem } from 'reactstrap';
import { cn } from '@/utils/cn';
import { navigation } from '@/data/navigation';
import { Logo } from '@/components/Logo';
import { Icon } from '@/components/Icon';

interface NavbarProps {
  onPartnerClick: () => void;
  onDemoClick: () => void;
}

export function SiteNavbar({ onPartnerClick, onDemoClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const preference = window.localStorage.getItem('ptr-theme');
    return preference
      ? preference === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', isDark);
    window.localStorage.setItem('ptr-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const close = () => setIsOpen(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-3 z-[1000] transition-all duration-300',
      )}
    >
      <Navbar
        light
        expand="lg"
        container={false}
        className={cn(
          'container-px rounded-2xl border bg-white/85 shadow-[0_8px_32px_rgba(18,35,62,0.08)] backdrop-blur-xl transition-all duration-300',
          scrolled || isOpen
            ? 'border-brand-100 py-2'
            : 'border-white/70 py-2.5 lg:py-3',
        )}
      >
        <div className="flex w-full items-center justify-between gap-4">
          <Logo compact={isOpen} tone="dark" />

          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="whitespace-nowrap rounded-lg px-3.5 py-2 text-[15px] font-medium text-brand-ink/80 transition-colors hover:bg-brand-50 hover:text-brand-green"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDark((value) => !value)}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-100 bg-brand-50 text-brand-700 transition-colors hover:bg-brand-100"
            >
              <Icon name={isDark ? 'bi-sun-fill' : 'bi-moon-stars-fill'} />
            </button>

            <a
              href="tel:+919369061397"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50 md:inline-flex lg:hidden xl:inline-flex"
              aria-label="Call Purvanchal Teleradiology on 9369061397"
            >
              <Icon name="bi-telephone-fill" className="text-brand-green" />
              <span>9369061397</span>
            </a>

            <button
              type="button"
              onClick={onDemoClick}
              className="hidden whitespace-nowrap rounded-full bg-brand-green px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lift sm:inline-flex"
            >
              Request a Demo
            </button>

            <NavbarToggler
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-white p-0 text-brand-navy lg:hidden"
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
            className="mt-3 gap-1 border-t border-brand-100 pt-3 lg:hidden"
          >
            {navigation.map((item) => (
              <NavItem key={item.label}>
                <a
                  href={item.href}
                  onClick={close}
                  className="block whitespace-nowrap rounded-lg px-3.5 py-2.5 text-[15px] font-medium text-brand-ink/85 transition-colors hover:bg-brand-50 hover:text-brand-green"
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
                  onDemoClick();
                }}
                className="w-full rounded-xl bg-brand-green px-5 py-3 text-center text-sm font-semibold text-white shadow-card transition-colors hover:bg-brand-dark"
              >
                Request a Demo
              </button>
            </NavItem>
            <NavItem>
              <button
                type="button"
                onClick={() => {
                  close();
                  onPartnerClick();
                }}
                className="w-full rounded-xl border border-brand-200 bg-white px-5 py-3 text-center text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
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
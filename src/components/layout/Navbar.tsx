import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLockup } from '../ui/BrandMarks';
import { RegisterButton } from '../ui/RegisterButton';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Tracks', href: '#tracks' },
  { label: 'Eligibility', href: '#eligibility' },
  { label: 'Process', href: '#process' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Awards', href: '#awards' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b-[1.5px] border-[#1B1325] bg-[#FFFBF5]/95 backdrop-blur-md shadow-[0_4px_20px_-8px_rgba(27,19,37,0.14)]'
          : 'border-b border-[#1B1325]/10 bg-[#FFFBF5]/90 backdrop-blur-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#B7EB34] focus:px-4 focus:py-2 focus:font-bold focus:text-[#1B1325]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center rounded-xl focus-visible:outline-[#FF5A4E]"
          aria-label="IDEORA 2027 Home"
        >
          <BrandLockup theme="light" />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 font-display text-sm font-semibold tracking-[-0.01em] text-[#524663] transition-colors hover:bg-[#F5EFE6] hover:text-[#1B1325]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <RegisterButton label="Register Now" variant="coral" size="sm" />
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <RegisterButton label="Register Now" variant="coral" size="sm" className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-[#1B1325] bg-[#F5EFE6] text-[#1B1325] transition-colors hover:bg-[#B7EB34]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t-[1.5px] border-[#1B1325] bg-[#FFFBF5] px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[#1B1325]/15 bg-[#F5EFE6]/70 px-3.5 py-2.5 font-display text-sm font-semibold tracking-[-0.01em] text-[#1B1325] transition-colors hover:border-[#1B1325] hover:bg-[#F2EBFF]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4">
            <RegisterButton label="Register Now" variant="coral" size="md" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}

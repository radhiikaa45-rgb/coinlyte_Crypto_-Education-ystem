import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandWordmark } from './ui/MotionPrimitives';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Learn', href: '#learn' },
  { label: 'Courses', href: '#courses' },
  { label: 'Videos', href: '#videos' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#05070E]/92 border-b border-white/[0.08]'
          : 'bg-[#05070E]/55 border-b border-white/[0.05]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="text-lg whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        >
          <BrandWordmark />
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gradient-to-r after:from-white after:to-blue-400 after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#courses"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#courses');
            }}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:from-blue-500 hover:to-sky-400 active:scale-[0.98]"
          >
            Explore Courses
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] text-slate-200 md:hidden cursor-pointer hover:bg-white/[0.06]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#05070E]/96 px-5 pb-6 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-200 hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#courses"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#courses');
              }}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 px-5 text-sm font-semibold text-white"
            >
              Explore Courses
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

import { SITE_CONFIG } from '../data/siteConfig';
import { BrandMark, BrandWordmark } from './ui/MotionPrimitives';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Crypto Learning', href: '#learn' },
  { label: 'Online Courses', href: '#courses' },
  { label: 'YouTube Videos', href: '#videos' },
  { label: 'Why COINLYTE', href: '#why' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#04060C] py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-lg"
            >
              <BrandMark className="h-6 w-6" />
              <BrandWordmark />
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.subtitle}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm sm:grid-cols-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-400 transition-colors hover:text-white whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Required Educational Disclaimer */}
        <div className="mt-12 border-t border-white/[0.08] pt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-xs leading-relaxed text-slate-400">
            {SITE_CONFIG.footerDisclaimer}
          </p>
          <p className="text-xs text-slate-500 whitespace-nowrap shrink-0">
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

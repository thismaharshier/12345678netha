import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
];

interface NavbarProps {
  isDarkNav: boolean;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onOpenContact: () => void;
}

export function Navbar({
  isDarkNav,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onOpenContact,
}: NavbarProps) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b glass-surface ${
        isDarkNav
          ? 'bg-[rgba(22,22,23,0.84)] text-[#F5F5F7] border-white/10'
          : 'bg-[rgba(255,255,255,0.84)] text-[#1D1D1F] border-black/[0.08]'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1080px] mx-auto h-12 px-5 sm:px-6 flex items-center justify-between gap-8"
      >
        <a
          href="#top"
          className="text-[15px] font-semibold tracking-tight whitespace-nowrap shrink-0 py-1 font-[var(--font-display)]"
        >
          {PORTFOLIO_DATA.name}
        </a>

        <ul className="hidden md:flex items-center gap-7 text-[13px] font-normal">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`whitespace-nowrap shrink-0 transition-colors duration-200 hover:underline underline-offset-4 ${
                  isDarkNav
                    ? 'text-white/80 hover:text-white'
                    : 'text-[#1D1D1F]/75 hover:text-[#1D1D1F]'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden md:inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-lg transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden border-t ${mobileMenuOpen ? 'block' : 'hidden'} ${
          isDarkNav
            ? 'border-white/10 bg-[#161617]/95 text-[#F5F5F7]'
            : 'border-black/5 bg-white/95 text-[#1D1D1F]'
        }`}
      >
        <div className="px-6 py-4 flex flex-col">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onCloseMobileMenu}
              className="py-3 text-base font-medium tracking-tight border-b border-current/10 last:border-b-0 min-h-[44px] flex items-center"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#activities"
            onClick={onCloseMobileMenu}
            className="py-3 text-base font-medium tracking-tight border-b border-current/10 min-h-[44px] flex items-center"
          >
            Activities
          </a>
          <button
            type="button"
            onClick={() => {
              onCloseMobileMenu();
              onOpenContact();
            }}
            className="mt-4 w-full py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium cursor-pointer min-h-[44px]"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
}

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D9C8B0] bg-[#F6F0E6]/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Typographic RY Brand Monogram */}
        <a
          href="#top"
          className="flex items-center gap-3 text-[#29231F] transition hover:opacity-80"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A68] bg-[#D9C8B0] text-sm font-bold tracking-wider text-[#29231F]">
            RY
          </span>
          <span className="text-sm font-semibold tracking-wide text-[#29231F]">
            Rehima Yesuf
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-[#684B3A] transition hover:text-[#29231F]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Action Button */}
        <a
          href="#contact"
          className="hidden rounded-full bg-[#29231F] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#F6F0E6] transition hover:bg-[#684B3A] md:inline-block"
        >
          Let&apos;s Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg border border-[#D9C8B0] p-2 text-[#29231F] transition hover:bg-[#D9C8B0]/60 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#D9C8B0] bg-[#F6F0E6] px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-medium text-[#684B3A] transition hover:text-[#29231F]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
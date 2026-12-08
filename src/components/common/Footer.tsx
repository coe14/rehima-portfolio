import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../../data/skills';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D9C8B0] bg-[#F6F0E6] text-[#29231F]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold tracking-wide text-[#29231F]">
            Rehima Yesuf
          </p>
          <p className="mt-1 text-xs text-[#684B3A]">
            Software Engineering Student &amp; Full-Stack MERN Developer · © {currentYear}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target={link.url.startsWith('mailto:') ? undefined : '_blank'}
              rel={link.url.startsWith('mailto:') ? undefined : 'noreferrer'}
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-[#684B3A] transition hover:text-[#29231F]"
            >
              <span>{link.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A68]" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
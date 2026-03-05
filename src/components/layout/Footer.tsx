import { FOOTER } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-dark-alt py-10">
      <div className="max-w-[1290px] mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-6 mb-6">
          {FOOTER.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/65 hover:text-accent-cyan transition-colors text-sm font-[family-name:var(--font-rubik)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-sm">{FOOTER.copyright}</p>
          <div className="flex gap-6">
            {FOOTER.bottomLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-white/50 hover:text-white/80 text-sm transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import Image from 'next/image';
import { NAV_LINKS } from '@/lib/constants';
import { MobileMenu } from './MobileMenu';

export function Header() {
  return (
    <header className="bg-blue-white">
      <div className="max-w-[1290px] mx-auto px-4 flex items-center justify-between h-20">
        <a href="#">
          <Image src="/images/logo.png" alt="Gloma Pro" width={140} height={35} className="h-8 w-auto" priority />
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-dark-alt hover:text-primary transition-colors font-[family-name:var(--font-rubik)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinksProps {
  isLoggedIn: boolean;
}

export default function NavLinks({ isLoggedIn }: NavLinksProps) {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/projects', label: 'Projects' },
    isLoggedIn
      ? { href: '/dashboard', label: 'Dashboard' }
      : { href: '/login', label: 'Login' },
  ];

  return (
    <nav className="flex gap-6" aria-label="Primary">
      {links.map((link) => {
        const isActive =
          link.href === '/'
            ? pathname === '/'
            : pathname === link.href ||
              pathname.startsWith(`${link.href}/`);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={
              isActive
                ? 'font-bold text-blue-400 underline underline-offset-4'
                : 'text-white hover:text-blue-300'
            }
            aria-current={isActive ? 'page' : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

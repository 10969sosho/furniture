'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from '@/components/ui/Icons';

const links = [
  ['Collections', '/collections/furniture'],
  ['Furniture', '/collections/furniture'],
  ['Lighting', '/collections/lighting'],
  ['Decor', '/collections/decor'],
  ['Outdoor', '/collections/outdoor']
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const overDark = pathname === '/' || pathname.startsWith('/collections/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${overDark ? 'over-dark' : ''} ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="utility-bar"><span>Discover the new collection</span><span>Jakarta · Indonesia</span></div>
      <nav className="main-nav shell" aria-label="Main navigation">
        <div className="nav-links nav-links-left">{links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <CloseIcon /> : <MenuIcon />}</button>
        <Link href="/" className="wordmark" aria-label="SinarIndahTeknik home"><span>SINARINDAH</span><span>TEKNIK</span></Link>
        <div className="nav-actions"><button aria-label="Search"><SearchIcon /></button><button className="account-link">Account</button><button aria-label="Cart"><BagIcon /><small>0</small></button></div>
      </nav>
      <div className="mobile-panel">
        <div className="mobile-panel-links">{links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/about" onClick={() => setOpen(false)}>Our Story</Link><Link href="/contact" onClick={() => setOpen(false)}>Contact</Link></div>
      </div>
    </header>
  );
}

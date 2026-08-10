import Link from 'next/link';

const groups = [
  { title: 'Collection', links: [['Furniture', '/collections/furniture'], ['Lighting', '/collections/lighting'], ['Decor', '/collections/decor'], ['Outdoor', '/collections/outdoor'], ['Accessories', '/collections/accessories']] },
  { title: 'Company', links: [['About', '/about'], ['Our Story', '/about'], ['Projects', '/about'], ['Contact', '/contact']] },
  { title: 'Help', links: [['FAQ', '/contact'], ['Shipping', '/contact'], ['Returns', '/contact'], ['Privacy', '/contact']] }
];

export function Footer() {
  return <footer className="footer dark-section"><div className="shell"><div className="footer-top"><div className="footer-brand"><Link href="/" className="footer-logo">SINARINDAHTEKNIK</Link><p>Premium furniture and interior pieces<br />for refined spaces.</p></div><div className="footer-groups">{groups.map((group) => <div key={group.title}><h3>{group.title}</h3>{group.links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div>)}<div><h3>Social</h3><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a><a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a></div></div></div><div className="footer-bottom"><span>© 2026 SinarIndahTeknik</span><span>All Rights Reserved.</span><span>Made with intention.</span></div></div></footer>;
}

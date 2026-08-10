import Link from 'next/link';

export default function NotFound() { return <div className="not-found shell"><span className="eyebrow">404</span><h1>This page has<br /><em>gone quiet.</em></h1><Link href="/" className="button button-dark">Return home</Link></div>; }

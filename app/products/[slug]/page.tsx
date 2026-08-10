import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { getProduct, products } from '@/lib/products';

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 4);
  return <div className="detail-page"><div className="shell breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={`/collections/${product.category.toLowerCase()}`}>{product.category}</Link><span>/</span><span>{product.name}</span></div><div className="shell detail-layout"><div className="gallery-grid">{product.images.map((src, index) => <div className={`gallery-image gallery-image-${index + 1}`} key={src}><Image src={src} alt={`${product.name} view ${index + 1}`} fill priority={index === 0} sizes="(max-width: 768px) 100vw, 42vw" /></div>)}</div><Reveal className="product-info"><span className="eyebrow">{product.new ? 'New arrival' : product.category}</span><h1>{product.name}</h1><p className="detail-material">{product.material}</p><p className="detail-description">{product.description}</p><div className="detail-price">{product.price}</div><Link href="/contact" className="button button-dark">Request information <Arrow size={16} /></Link><div className="detail-specs"><div><span>Dimensions</span><strong>{product.dimensions}</strong></div><div><span>Material</span><strong>{product.material}</strong></div><div><span>Care</span><strong>Wipe with a soft, dry cloth</strong></div></div></Reveal></div><section className="section shell related-section"><div className="section-heading"><div><span className="eyebrow">You may also like</span><h2>Related pieces</h2></div></div><div className="product-grid">{related.map((item) => <Link href={`/products/${item.slug}`} className="product-card" key={item.slug}><div className="product-image"><Image src={item.images[0]} alt={item.name} fill sizes="25vw" /></div><div className="product-meta"><div><h3>{item.name}</h3><p>{item.material}</p></div><span>{item.price}</span></div></Link>)}</div></section></div>;
}

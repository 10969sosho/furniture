import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/ui/Icons';
import { getCategory, products, categories } from '@/lib/products';

export function generateStaticParams() { return categories.map((category) => ({ slug: category.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const category = getCategory((await params).slug); return category ? { title: category.name, description: category.description } : {}; }

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const collection = products.filter((product) => product.category.toLowerCase() === category.slug);
  return <div className="collection-page"><section className="collection-hero"><Image src={category.photo} alt={`${category.name} collection`} fill priority sizes="100vw" /><div className="collection-hero-shade" /><div className="shell collection-hero-copy"><span className="eyebrow">SinarIndahTeknik / 01</span><h1>{category.name}</h1><p>{category.description}</p></div></section><section className="section shell collection-content"><div className="collection-toolbar"><p><strong>{collection.length}</strong> pieces</p><div><button>Filter <span>+</span></button><button>Sort by <span>↕</span></button></div></div><div className="collection-grid">{collection.map((product) => <Link href={`/products/${product.slug}`} className="product-card" key={product.slug}><div className="product-image"><Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 768px) 50vw, 25vw" />{product.new && <span className="product-label">New</span>}</div><div className="product-meta"><div><h2>{product.name}</h2><p>{product.material}</p></div><span>{product.price}</span></div></Link>)}</div></section><section className="collection-note dark-section"><div className="shell"><span className="eyebrow">A considered edit</span><p>Every piece is made to live with you, bringing a sense of warmth, balance, and quiet character to the rooms around it.</p><Link href="/contact" className="text-link light-link">Speak with our team <Arrow size={15} /></Link></div></section></div>;
}

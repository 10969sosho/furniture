import Image from 'next/image';
import Link from 'next/link';
import { categories, featuredProducts } from '@/lib/products';
import { Arrow } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const rooms = [
  { name: 'Living Room', photo: 'photo-1501127122-f385ca6ddd9d' },
  { name: 'Dining Room', photo: 'photo-1618220179428-22790b461013' },
  { name: 'Bedroom', photo: 'photo-1616486338812-3dadae4b4ace' },
  { name: 'Office', photo: 'photo-1497366811353-6870744d04b2' },
  { name: 'Outdoor', photo: 'photo-1600585154340-be6161a56a0c' }
];

const materialCards = [
  { title: 'Natural Wood', description: 'Warm textures and enduring character.', photo: 'photo-1615874959474-d609969a20ed' },
  { title: 'Metal', description: 'Refined finishes with architectural presence.', photo: 'photo-1595514535415-dae8580c416c' },
  { title: 'Textile', description: 'Softness designed for everyday living.', photo: 'photo-1507652313519-d4e9174996dd' }
];

const img = (id: string, width = 1600, height = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=85`;

function Hero() {
  return <section className="hero"><Image src={img('photo-1616486029423-aaa4789e8c9a', 2400, 1800)} alt="Warm contemporary interior with refined furniture" fill priority sizes="100vw" className="hero-image" /><div className="hero-shade" /><div className="hero-content shell"><span className="eyebrow hero-eyebrow">The new collection</span><h1>Furniture made<br /><em>for refined spaces.</em></h1><div className="hero-actions"><Link href="/collections/furniture" className="button button-light">Explore collection <Arrow size={16} /></Link><Link href="/about" className="hero-story">Discover our story <Arrow size={15} /></Link></div></div><div className="hero-caption">01 <span /> A study in natural materials</div></section>;
}

function CategoryGrid() {
  return <section className="section shell category-section"><SectionHeading eyebrow="The collection" title="Explore the collection" description="Thoughtfully designed pieces for modern interiors." /><div className="category-grid">{categories.map((category, index) => <Reveal key={category.slug} className={`category-tile category-${index + 1}`} delay={index * 0.06}><Link href={`/collections/${category.slug}`}><div className="image-wrap"><Image src={category.photo} alt={category.name} fill sizes="(max-width: 768px) 50vw, 33vw" /></div><div className="tile-overlay"><div><h3>{category.name}</h3><span>Explore <Arrow size={14} /></span></div></div></Link></Reveal>)}</div></section>;
}

function FeaturedProducts() {
  return <section className="section shell products-section" id="collection"><SectionHeading eyebrow="A considered edit" title="Selected pieces" link="View all pieces" /><div className="product-grid">{featuredProducts.slice(0, 4).map((product, index) => <Reveal key={product.slug} delay={index * 0.08}><Link href={`/products/${product.slug}`} className="product-card"><div className="product-image"><Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 768px) 50vw, 25vw" />{product.new && <span className="product-label">New</span>}</div><div className="product-meta"><div><h3>{product.name}</h3><p>{product.material}</p></div><span>{product.price}</span></div></Link></Reveal>)}</div></section>;
}

function BrandStory() {
  return <section className="section shell story-section"><div className="story-image"><Image src={img('photo-1538688525198-9b88f6f53126', 1400, 1750)} alt="Sunlit living room with layered natural materials" fill sizes="(max-width: 768px) 100vw, 52vw" /></div><Reveal className="story-copy"><span className="eyebrow">Our philosophy</span><h2>Designed with<br /><em>intention.</em></h2><p>SinarIndahTeknik brings together timeless forms, natural materials, and thoughtful craftsmanship to create pieces that belong naturally in contemporary spaces.</p><Link href="/about" className="text-link">Our story <Arrow size={15} /></Link></Reveal></section>;
}

function Materials() {
  return <section className="materials dark-section"><div className="shell"><Reveal><SectionHeading eyebrow="The way we make" title="Material matters." description="The best interiors begin with things that feel as good as they look." /></Reveal><div className="materials-grid">{materialCards.map((item, index) => <Reveal key={item.title} delay={index * 0.1}><article className="material-card"><div className="material-image"><Image src={img(item.photo, 1200, 1400)} alt={`${item.title} material detail`} fill sizes="(max-width: 768px) 100vw, 33vw" /></div><div className="material-copy"><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></div></article></Reveal>)}</div></div></section>;
}

function Inspiration() {
  return <section className="inspiration"><Image src={img('photo-1600585152220-90363fe7e115', 2400, 1600)} alt="Architectural dining space with soft evening light" fill sizes="100vw" /><div className="inspiration-overlay" /><Reveal className="inspiration-content"><span className="eyebrow">The Sinar edit</span><h2>Spaces tell<br /><em>stories.</em></h2><Link href="/about" className="button button-light">View inspiration <Arrow size={16} /></Link></Reveal></section>;
}

function Rooms() {
  return <section className="section shell rooms-section"><SectionHeading eyebrow="Find your setting" title="Designed for every space" description="A collection that moves naturally through the rooms of a well-lived life." /><div className="rooms-grid">{rooms.map((room, index) => <Reveal key={room.name} className={`room-card room-${index + 1}`} delay={index * 0.05}><Link href="/collections/furniture"><Image src={img(room.photo, 1400, 1000)} alt={room.name} fill sizes="(max-width: 768px) 50vw, 33vw" /><span>{room.name}</span><Arrow size={15} /></Link></Reveal>)}</div></section>;
}

function Values() {
  const values = ['Craftsmanship', 'Timeless design', 'Natural materials', 'Thoughtful details'];
  return <section className="values-section shell"><div className="values-intro"><span className="eyebrow">What we believe</span><p>Good design is felt before it is noticed.</p></div><div className="values-grid">{values.map((value, index) => <Reveal key={value} delay={index * 0.08}><div className="value-item"><span>0{index + 1}</span><h3>{value}</h3></div></Reveal>)}</div></section>;
}

function Newsletter() {
  return <section className="newsletter"><div className="shell newsletter-inner"><div><span className="eyebrow">A note from us</span><h2>Stay inspired.</h2><p>Receive new collections, design stories, and inspiration.</p></div><form><label className="sr-only" htmlFor="email">Your email address</label><input id="email" type="email" placeholder="Your email address" required /><button type="submit">Subscribe <Arrow size={15} /></button></form></div></section>;
}

export function HomePage() {
  return <><Hero /><CategoryGrid /><FeaturedProducts /><BrandStory /><Materials /><Inspiration /><Rooms /><Values /><section className="contact-cta dark-section"><div className="shell"><span className="eyebrow">Begin a conversation</span><h2>Let&apos;s create a space<br /><em>worth remembering.</em></h2><p>Talk to our team about furniture, interior projects, and custom requirements.</p><div className="cta-actions"><Link href="/collections/furniture" className="button button-light">View collection <Arrow size={16} /></Link><Link href="/contact" className="text-link light-link">Contact us <Arrow size={15} /></Link></div></div></section><Newsletter /></>;
}

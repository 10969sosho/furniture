import type { MetadataRoute } from 'next';
import { products, categories } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap { const base = 'https://furniture.solusisurabaya.com'; return [{ url: base, lastModified: new Date() }, { url: `${base}/about`, lastModified: new Date() }, { url: `${base}/contact`, lastModified: new Date() }, ...categories.map((item) => ({ url: `${base}/collections/${item.slug}`, lastModified: new Date() })), ...products.map((item) => ({ url: `${base}/products/${item.slug}`, lastModified: new Date() }))]; }

import { Arrow } from '@/components/ui/Icons';

export function SectionHeading({ eyebrow, title, description, link, centered = false }: { eyebrow?: string; title: string; description?: string; link?: string; centered?: boolean }) {
  return <div className={`section-heading ${centered ? 'is-centered' : ''}`}><div><span className="eyebrow">{eyebrow ?? 'Collection'}</span><h2>{title}</h2></div>{description && <p>{description}</p>}{link && <a className="text-link" href="#collection">{link} <Arrow size={15} /></a>}</div>;
}

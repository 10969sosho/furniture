type IconProps = { size?: number };

export function Arrow({ size = 16 }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1" strokeLinecap="square" /></svg>;
}

export function SearchIcon({ size = 18 }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.6" cy="8.6" r="5.6" stroke="currentColor" /><path d="m13 13 4.2 4.2" stroke="currentColor" strokeLinecap="round" /></svg>;
}

export function BagIcon({ size = 18 }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 6.5h13l-.7 10h-11l-1.3-10Z" stroke="currentColor" /><path d="M7 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" /></svg>;
}

export function MenuIcon({ size = 20 }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M2 6h16M2 14h16" stroke="currentColor" /></svg>;
}

export function CloseIcon({ size = 20 }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" stroke="currentColor" /></svg>;
}

export interface AvatarProps {
  name: string;
  size?: number;
  /** Optional image URL. Falls back to generated initials. */
  src?: string;
  /** Hide from assistive tech when the name is already shown next to it. */
  decorative?: boolean;
}

function hueFor(name: string): number {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

export function Avatar({ name, size = 32, src, decorative }: AvatarProps) {
  const hue = hueFor(name);
  const style = {
    width: size,
    height: size,
    fontSize: Math.round(size * 0.18) * 2,
    background: src ? undefined : `linear-gradient(140deg, hsl(0 0% ${30 + (hue % 4) * 4}%), hsl(0 0% ${18 + (hue % 4) * 4}%))`,
  };
  return src ? (
    <img className="pb-avatar" src={src} alt={decorative ? '' : name} style={{ ...style, objectFit: 'cover' }} />
  ) : (
    <span className="pb-avatar" style={style} {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': name })}>
      {initials(name)}
    </span>
  );
}

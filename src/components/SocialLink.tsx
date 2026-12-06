import type { SocialLink as SocialLinkData } from '../types';

interface SocialLinkProps {
  link: SocialLinkData;
  className?: string;
}

/** 可复用的联系方式链接：普通链接新开标签页，mailto 保留浏览器默认行为 */
export default function SocialLink({ link, className = '' }: SocialLinkProps) {
  const isMail = link.url.startsWith('mailto:');

  return (
    <a
      href={link.url}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noopener noreferrer'}
      aria-label={link.label}
      className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted transition hover:-translate-y-0.5 hover:border-indigo-400/50 hover:text-content ${className}`}
    >
      {link.icon && <span aria-hidden="true">{link.icon}</span>}
      <span>{link.label}</span>
    </a>
  );
}

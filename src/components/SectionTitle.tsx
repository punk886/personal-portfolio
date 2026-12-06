import Reveal from './Reveal';

interface SectionTitleProps {
  /** 小标题，如 SKILLS */
  eyebrow?: string;
  title: string;
  description?: string;
}

/** 全站统一的区块标题，带渐变高亮 */
export default function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <Reveal className="mb-10 md:mb-14">
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-indigo-400">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}

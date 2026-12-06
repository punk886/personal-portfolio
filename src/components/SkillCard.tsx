import { skillCategoryLabels } from '../data/skills';
import type { Skill } from '../types';

interface SkillCardProps {
  skill: Skill;
}

/** 单个技能卡片，支持 1-5 级熟练度可视化 */
export default function SkillCard({ skill }: SkillCardProps) {
  const level = skill.level ?? 0;

  return (
    <div className="group h-full rounded-2xl border border-white/10 bg-surface/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-500/10">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            {skillCategoryLabels[skill.category]}
          </p>
          <h4 className="mt-2 text-lg font-semibold text-content">{skill.name}</h4>
        </div>
        {skill.icon && (
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white"
          >
            {skill.icon}
          </span>
        )}
      </div>

      {/* 熟练度条：仅在配置了 level 时渲染 */}
      {level > 0 && (
        <div className="mt-5" aria-label={`熟练度 ${level} / 5`}>
          <div className="flex gap-1">
            {Array.from({ length: 5 }, (_, index) => (
              <span
                key={index}
                className={`h-1.5 flex-1 rounded-full ${
                  index < level ? 'bg-accent' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import { skillCategoryLabels, skills } from '../data/skills';
import type { Skill } from '../types';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import SkillCard from './SkillCard';

// 固定分类顺序，保证展示稳定
const categories: Skill['category'][] = ['frontend', 'backend', 'tool', 'other'];

/** 技能展示区：按分类分组渲染技能卡片 */
export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionTitle
        eyebrow="Skills"
        title="技术技能"
        description="以下是我常用的技术栈与工具。熟练度以 1-5 级表示，仅用于快速参考。"
      />

      <div className="space-y-12">
        {categories.map((category) => {
          const items = skills.filter((skill) => skill.category === category);
          if (items.length === 0) return null;

          return (
            <Reveal key={category}>
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-muted">
                {skillCategoryLabels[category]}
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

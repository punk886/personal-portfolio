import type { Skill } from '../types';

/** 技能分类的中文名称，供 Skills 与 SkillCard 共用 */
export const skillCategoryLabels: Record<Skill['category'], string> = {
  frontend: '前端',
  backend: '后端',
  tool: '工具与工程化',
  other: '其他',
};

// 技能配置：按需增删即可
export const skills: Skill[] = [
  { name: 'React', category: 'frontend', level: 5 },
  { name: 'TypeScript', category: 'frontend', level: 5 },
  { name: 'Tailwind CSS', category: 'frontend', level: 4 },
  { name: 'HTML / CSS', category: 'frontend', level: 5 },
  { name: 'Node.js', category: 'backend', level: 4 },
  { name: 'Python', category: 'backend', level: 3 },
  { name: 'REST API', category: 'backend', level: 4 },
  { name: 'Git', category: 'tool', level: 5 },
  { name: 'Vite', category: 'tool', level: 4 },
  { name: 'Docker', category: 'tool', level: 3 },
  { name: '响应式设计', category: 'other', level: 5 },
  { name: '技术写作', category: 'other', level: 4 },
];

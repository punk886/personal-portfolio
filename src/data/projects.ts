import type { Project } from '../types';

// 项目配置：新增项目时复制一项并修改即可
export const projects: Project[] = [
  {
    id: 'taskflow',
    title: 'TaskFlow 任务协作平台',
    description:
      '面向小团队的任务管理工具，支持看板视图、成员分配、截止提醒与进度统计。',
    image: '/assets/project-taskflow.svg',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    links: [
      { label: '在线预览', url: 'https://example.com/taskflow' },
      { label: '源码', url: 'https://github.com/' },
    ],
    featured: true,
  },
  {
    id: 'insight-dashboard',
    title: 'Insight 数据可视化仪表盘',
    description:
      '聚合多数据源的业务指标看板，提供实时图表、筛选器与自定义报表导出。',
    image: '/assets/project-dashboard.svg',
    tags: ['React', 'TypeScript', 'Chart.js', 'REST API'],
    links: [{ label: '查看项目', url: 'https://example.com/insight' }],
  },
  {
    id: 'focus-todo',
    title: 'Focus 极简待办清单',
    description:
      '移动端优先的待办应用，支持番茄钟、离线存储与本地数据备份。',
    image: '/assets/project-todo.svg',
    tags: ['React', 'Vite', 'Tailwind CSS', 'LocalStorage'],
    links: [{ label: '在线体验', url: 'https://example.com/focus' }],
  },
];

# 个人作品集网站 — 技术设计文档（TECH_DESIGN）

| 项目 | 内容 |
| --- | --- |
| 文档版本 | v1.0 |
| 创建日期 | 2026-12-06 |
| 对应 PRD | `PRD.md` v1.0 |

## 1. 技术选型

| 层次 | 技术 | 说明 |
| --- | --- | --- |
| 框架 | React 18+ | 函数式组件 + Hooks |
| 语言 | TypeScript | 类型安全，数据与组件接口明确 |
| 样式 | Tailwind CSS | 原子化类名，响应式断点原生支持 |
| 构建 | Vite | 快速开发服务器与生产构建 |
| 动画 | CSS Transition / Animation + IntersectionObserver | 无额外动画库，滚动进入视口触发 |
| 部署 | 静态托管（Vercel / Netlify / GitHub Pages 等） | 构建产物为 `dist/` |

## 2. 目录结构

```
personal-portfolio/
├─ index.html                 # HTML 入口，设置 title / meta / 字体
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ tailwind.config.js         # 主题色、渐变、断点、动画扩展
├─ postcss.config.js
├─ public/
│  └─ assets/                 # 头像、项目截图等静态资源
└─ src/
   ├─ main.tsx                # React 挂载入口
   ├─ App.tsx                 # 页面组装
   ├─ index.css               # Tailwind 指令 + 全局基础样式
   ├─ types/
   │  └─ index.ts             # Profile / Skill / Project 类型定义
   ├─ data/
   │  ├─ profile.ts           # 个人介绍与联系方式配置
   │  ├─ skills.ts            # 技能配置
   │  └─ projects.ts          # 项目配置
   ├─ hooks/
   │  └─ useReveal.ts         # 基于 IntersectionObserver 的进入视口动画 Hook
   └─ components/
      ├─ Navbar.tsx           # 响应式导航（移动端菜单）
      ├─ Hero.tsx             # 个人介绍区
      ├─ Skills.tsx           # 技能区
      ├─ Projects.tsx         # 项目区
      ├─ ProjectCard.tsx      # 单个项目卡片（可复用）
      ├─ SkillCard.tsx        # 单个技能卡片（可复用）
      ├─ SectionTitle.tsx     # 通用区块标题
      ├─ SocialLink.tsx       # 联系方式链接（可复用）
      └─ Footer.tsx           # 页脚
```

## 3. 数据模型

```ts
// src/types/index.ts

export interface SocialLink {
  label: string;       // 如 "GitHub"
  url: string;
  icon?: string;       // 可选图标标识
}

export interface Profile {
  name: string;
  avatar: string;      // 图片路径或 URL
  title: string;       // 一句话职位/标题
  bio: string;         // 简介
  location?: string;
  email: string;
  socials: SocialLink[];
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tool' | 'other';
  level?: number;      // 1-5，可选
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;       // 截图路径或 URL
  tags: string[];      // 技术标签
  links: { label: string; url: string }[];
  featured?: boolean;
}
```

数据全部放在 `src/data/`，页面组件只读取配置，不写死内容。

## 4. 组件设计

| 组件 | 职责 | 复用点 |
| --- | --- | --- |
| `Navbar` | 导航锚点、移动端菜单开合 | 单一实例，状态用 `useState` |
| `Hero` | 展示个人介绍与 CTA | 读取 `profile` 配置 |
| `Skills` | 按分类渲染技能卡片 | 复用 `SkillCard`、`SectionTitle` |
| `SkillCard` | 单个技能展示 | 接收 `Skill` props |
| `Projects` | 项目网格容器 | 复用 `ProjectCard`、`SectionTitle` |
| `ProjectCard` | 单个项目卡片 | 接收 `Project` props，处理图片降级 |
| `SectionTitle` | 区块标题与副标题 | 全站统一标题样式 |
| `SocialLink` | 联系方式链接 | Hero 与 Footer 共用 |
| `Footer` | 版权与联系方式 | 复用 `SocialLink` |

组件规范：函数式组件 + Hooks；props 使用明确 TypeScript 接口；关键逻辑添加注释。

## 5. 样式方案

### 5.1 主题配置（`tailwind.config.js`）

```js
theme: {
  extend: {
    colors: {
      base: '#0a0a0a',        // 页面背景
      surface: '#141414',    // 卡片背景
      content: '#ffffff',    // 主文字
      muted: '#a3a3a3',      // 次要文字
    },
    backgroundImage: {
      accent: 'linear-gradient(135deg, #6366f1, #ec4899)',
    },
  },
}
```

- 全局：`body` 使用 `bg-base text-content`。
- 强调色：按钮、标题渐变、卡片边框高亮统一使用 `bg-accent` / `bg-gradient-to-r`。
- 字体：系统无衬线字体栈，避免外部字体阻塞首屏。

### 5.2 响应式策略

- 移动优先：默认单列，使用 `sm:` / `md:` / `lg:` 逐步增强。
- 容器：统一 `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`。
- 网格：`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`。
- 导航：移动端汉堡菜单（`useState` 控制开合），桌面端水平导航。

### 5.3 动画策略

- 平滑滚动：`html { scroll-behavior: smooth; }`（在 `index.css` 中设置）。
- 进入视口动画：自定义 `useReveal` Hook 封装 `IntersectionObserver`；元素进入视口后添加 `opacity-100 translate-y-0`，初始为 `opacity-0 translate-y-4`。
- 过渡：`transition-all duration-500 ease-out`。
- 降级：检测 `window.matchMedia('(prefers-reduced-motion: reduce)')`，命中时直接显示内容、关闭动画。

## 6. 关键实现流程

1. 初始化 Vite + React + TS 项目，安装并配置 Tailwind CSS。
2. 定义 `types` 与 `data`，填入示例个人/技能/项目数据。
3. 实现通用组件（`SectionTitle`、`SkillCard`、`ProjectCard`、`SocialLink`）。
4. 实现 `Navbar`、`Hero`、`Skills`、`Projects`、`Footer` 并组装 `App`。
5. 实现 `useReveal` Hook 并接入各区块。
6. 在 `index.html` 补充 SEO meta 与 Open Graph。
7. 本地验证：移动端 375px / 桌面 1440px 视口检查，`npm run build` 构建验证。
8. 部署静态产物 `dist/`。

## 7. 构建与脚本

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  }
}
```

## 8. 性能与可访问性

- 图片：项目截图使用 `loading="lazy"`，头像使用 `loading="eager"`。
- 图片失败：使用 `onError` 切换为占位样式。
- 外链：`target="_blank"` 必须配 `rel="noopener noreferrer"`。
- 语义化：使用 `<header>`、`<section>`、`<nav>`、`<footer>`、`<h1>~<h3>`。
- 键盘：导航链接可获得焦点，移动端菜单按钮有 `aria-label` / `aria-expanded`。

## 9. 风险与应对

| 风险 | 应对 |
| --- | --- |
| 外部图片链接失效 | 统一放 `public/assets/`，本地化资源；`onError` 占位 |
| 动画影响低性能设备 | IntersectionObserver 一次性触发；支持 reduced-motion |
| 内容频繁变更 | 数据与组件分离，只改 `src/data/` |
| 响应式断点遗漏 | 按 375 / 768 / 1440 三个宽度验收 |

import type { Profile } from '../types';

// 个人介绍配置：修改此处即可更新网站上的个人信息
export const profile: Profile = {
  name: '你的名字',
  avatar: '/assets/avatar.svg',
  title: '全栈开发工程师',
  bio: '专注于 Web 应用开发，喜欢把复杂问题拆解成简单、可维护的方案。这里记录了我做过的项目与掌握的技术，欢迎交流。',
  location: '中国 · 上海',
  email: 'hello@example.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/' },
    { label: '掘金', url: 'https://juejin.cn/' },
    { label: '邮箱', url: 'mailto:hello@example.com' },
  ],
};

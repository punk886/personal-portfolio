/** 联系方式/社交链接 */
export interface SocialLink {
  label: string;
  url: string;
  icon?: string;
}

/** 个人介绍数据 */
export interface Profile {
  name: string;
  avatar: string;
  title: string;
  bio: string;
  location?: string;
  email: string;
  socials: SocialLink[];
}

/** 技能数据 */
export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tool' | 'other';
  /** 熟练度 1-5，可选 */
  level?: number;
  icon?: string;
}

/** 项目中的外部链接 */
export interface ProjectLink {
  label: string;
  url: string;
}

/** 项目数据 */
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
}

import { useState } from 'react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

/** 单个项目卡片：截图、标题、描述、技术栈标签与链接 */
export default function ProjectCard({ project }: ProjectCardProps) {
  // 图片加载失败时降级为占位图，避免卡片布局被破坏
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface/80 transition duration-300 hover:-translate-y-1 hover:border-pink-400/40 hover:shadow-xl hover:shadow-pink-500/10">
      <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
        <img
          src={imageFailed ? '/assets/project-placeholder.svg' : project.image}
          alt={`${project.title} 项目截图`}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg">
            精选项目
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-content">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-5">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-indigo-300 transition hover:text-pink-300"
              >
                {link.label}
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

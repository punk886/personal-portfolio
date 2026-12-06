import { useState } from 'react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import SocialLink from './SocialLink';

/** 个人介绍区：大标题、简介、头像与联系方式 */
export default function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-36">
      {/* 背景光晕：纯装饰，不拦截点击 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-32 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-28">
        <Reveal className="order-2 lg:order-1">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            欢迎来到我的作品集
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            你好，我是
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>

          <p className="mt-5 text-xl font-medium text-content/90 sm:text-2xl">{profile.title}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">{profile.bio}</p>
          {profile.location && (
            <p className="mt-3 text-sm text-muted">位置：{profile.location}</p>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:opacity-95"
            >
              查看项目
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-content transition hover:border-indigo-400/60 hover:bg-white/5"
            >
              联系我
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {profile.socials.map((social) => (
              <SocialLink key={social.url} link={social} />
            ))}
          </div>
        </Reveal>

        <Reveal className="order-1 flex justify-center lg:order-2" delay={120}>
          <div className="relative w-56 sm:w-72 lg:w-80">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-accent opacity-30 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-full border-4 border-white/10 bg-surface shadow-2xl shadow-indigo-500/20">
              {avatarFailed ? (
                <div className="flex aspect-square items-center justify-center bg-accent text-6xl font-bold text-white">
                  {profile.name.slice(0, 1)}
                </div>
              ) : (
                <img
                  src={profile.avatar}
                  alt={`${profile.name} 的头像`}
                  loading="eager"
                  onError={() => setAvatarFailed(true)}
                  className="aspect-square w-full object-cover"
                />
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

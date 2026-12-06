import { profile } from '../data/profile';
import SocialLink from './SocialLink';

/** 页脚：联系方式与版权信息，同时作为导航中的「联系」锚点 */
export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-base py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold sm:text-3xl">想一起合作？</h2>
        <a
          href={`mailto:${profile.email}`}
          className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-lg font-semibold text-transparent transition hover:opacity-80"
        >
          {profile.email}
        </a>

        <div className="flex flex-wrap justify-center gap-3">
          {profile.socials.map((social) => (
            <SocialLink key={social.url} link={social} />
          ))}
        </div>

        <p className="mt-4 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import { Code2, Flame, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data.js";

const socialIcons = [Linkedin, Github, Code2, Mail];

export default function ProfileCard() {
  return (
    <aside className="profile-card relative self-start overflow-hidden rounded-[13px] bg-white px-[34px] pb-[39px] pt-[30px] text-black shadow-glow max-[809px]:mx-auto max-[809px]:w-full max-[809px]:max-w-[335px] max-[809px]:px-[30px] max-[809px]:pb-[32px] max-[809px]:pt-[29px] lg:sticky lg:top-[73px] lg:h-[640px] lg:w-[344px]">
      <svg
        className="profile-lines absolute inset-0 z-[1] h-full w-full"
        viewBox="0 0 344 640"
        fill="none"
        aria-hidden="true"
      >
        <path className="profile-line-desktop" d="M-18 8C42 98 145 98 190-28" />
        <path className="profile-line-desktop" d="M-42 482C78 487 94 414 172 410" />
        <path className="profile-line-mobile" d="M-18 8C42 98 145 98 190-28" />
        <path className="profile-line-mobile" d="M-44 318C4 326 25 287 70 292" />
      </svg>
      <img
        src={profile.image}
        alt={profile.name}
        className="relative z-10 mx-auto h-[283px] w-[240px] rounded-[8px] object-cover object-center max-[809px]:h-[210px] max-[809px]:w-[264px]"
      />
      <div className="relative z-10 mt-[26px] text-[31px] font-black leading-[1] max-[809px]:mt-[28px] max-[809px]:text-[30px]">
        {profile.name}
      </div>
      <div className="relative z-10 mx-auto mt-[20px] grid h-[34px] w-[34px] place-items-center rounded-full bg-[#f27b31] text-white max-[809px]:absolute max-[809px]:left-[48px] max-[809px]:top-[202px] max-[809px]:mt-0">
        <Flame size={17} fill="currentColor" strokeWidth={1.8} />
      </div>
      <p className="relative z-10 mt-[54px] text-[19px] font-medium leading-[1.06] text-[#565050] max-[809px]:mt-[24px] max-[809px]:text-[18px] max-[809px]:leading-[1.13]">
        {profile.bio}
      </p>
      <div className="relative z-10 mt-[37px] flex items-center justify-center gap-[27px] text-[#d66d4f] max-[809px]:mt-[24px] max-[809px]:gap-[28px]">
        {profile.socials.map((item, index) => {
          const Icon = socialIcons[index];
          return (
            <a
              key={item.label}
              href={item.href}
              title={item.label}
              aria-label={item.label}
              target={item.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="transition duration-300 hover:-translate-y-1 hover:text-[#ee7445]"
            >
              <Icon size={22} strokeWidth={2} />
            </a>
          );
        })}
      </div>
    </aside>
  );
}

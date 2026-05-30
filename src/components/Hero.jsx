import { ArrowRight, Layers, PanelTop } from "lucide-react";
import { skillCards, stats } from "../data.js";
import { Link } from "../router.jsx";
import Reveal from "./Reveal.jsx";

export default function Hero({ navigate }) {
  return (
    <div>
      <Reveal>
        <h1 className="hero-title text-[88px] font-black uppercase leading-[0.96] text-white max-[809px]:text-center max-[809px]:text-[46px]">
          <span className="block">Software</span>
          <span className="block text-dim">Engineer</span>
        </h1>
      </Reveal>
      <Reveal delay={90}>
        <p className="mt-[24px] max-w-[520px] text-[18px] font-medium leading-[1.42] text-muted max-[809px]:mx-auto max-[809px]:mt-[18px] max-[809px]:text-center max-[809px]:text-[17px]">
          Full-stack developer building scalable web, mobile, and AI-powered
          products with React Native, FastAPI, Supabase, MERN, and LLM
          workflows.
        </p>
      </Reveal>
      <Reveal delay={140}>
        <div className="mt-[64px] grid grid-cols-3 gap-[34px] max-[809px]:mt-[72px] max-[809px]:grid-cols-2 max-[809px]:gap-x-8 max-[809px]:gap-y-[38px]">
          {stats.map((stat, index) => (
            <div
              key={stat.value}
              className={`max-[809px]:text-center ${index === 2 ? "max-[809px]:col-span-2" : ""}`}
            >
              <div className="text-[60px] font-semibold leading-none text-white max-[809px]:text-[49px]">
                {stat.value}
              </div>
              <div
                className={`mt-[15px] text-[15px] font-medium uppercase leading-[1.15] text-muted max-[809px]:mx-auto max-[809px]:text-[14px] ${index === 2 ? "max-[809px]:max-w-[330px] max-[809px]:text-[43px] max-[809px]:font-normal max-[809px]:leading-[1.35]" : ""}`}
              >
                {stat.label.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={170}>
        <div className="mt-[60px] grid grid-cols-[260px_minmax(0,1fr)] gap-[22px] max-[809px]:mt-[62px] max-[809px]:grid-cols-1">
          {skillCards.map((card) => {
            const Icon = card.icon === "layers" ? Layers : PanelTop;
            const isOrange = card.tone === "orange";
            return (
              <Link
                key={card.title}
                href={card.href}
                navigate={navigate}
                className={`skill-card group relative flex h-[260px] flex-col justify-between overflow-hidden rounded-[8px] p-[21px] transition duration-300 hover:-translate-y-1 max-[809px]:h-[214px] max-[809px]:p-[20px] ${
                  isOrange ? "skill-orange text-white" : "skill-lime text-black"
                }`}
              >
                <Icon size={36} strokeWidth={2.1} />
                <h3 className="relative z-10 max-w-[235px] text-[25px] font-bold uppercase leading-[1.1] max-[809px]:max-w-[260px] max-[809px]:text-[23px]">
                  {card.title}
                </h3>
                <span className="absolute bottom-[22px] right-[21px] grid h-[32px] w-[32px] place-items-center rounded-[7px] border border-current transition duration-300 group-hover:translate-x-1">
                  <ArrowRight size={20} />
                </span>
              </Link>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}

import { tools } from "../data.js";
import { Link } from "../router.jsx";
import Reveal from "./Reveal.jsx";

function ToolIcon({ tool }) {
  if (tool.logos) {
    return (
      <span className="tech-logo tech-logo-grid" aria-hidden="true">
        {tool.logos.map((logo) => (
          <img key={logo} src={logo} alt="" />
        ))}
      </span>
    );
  }

  if (tool.image) {
    return (
      <span className="tech-logo" aria-hidden="true">
        <img src={tool.image} alt="" />
      </span>
    );
  }

  return (
    <span
      className="tech-tile grid h-[60px] w-[60px] place-items-center rounded-[11px] text-[18px] font-black text-black"
      style={{ "--tech-color": tool.accent }}
      aria-hidden="true"
    >
      {tool.initials}
    </span>
  );
}

export default function ToolGrid({ navigate }) {
  return (
    <div className="mt-[50px] grid grid-cols-2 gap-x-[70px] gap-y-[39px] max-[809px]:mx-auto max-[809px]:mt-[38px] max-[809px]:max-w-[310px] max-[809px]:grid-cols-1 max-[809px]:gap-y-[27px]">
      {tools.map((tool, index) => (
        <Reveal key={tool.title} delay={index * 55}>
          <Link
            href={tool.href}
            navigate={navigate}
            className="group flex items-center gap-[16px] transition duration-300 hover:-translate-y-1"
          >
            <ToolIcon tool={tool} />
            <span>
              <span className="block whitespace-nowrap text-[25px] font-bold leading-tight text-white">
                {tool.title}
              </span>
              <span className="mt-[4px] block text-[16px] font-medium text-muted">
                {tool.type}
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

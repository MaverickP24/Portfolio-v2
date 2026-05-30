import { ArrowUpRight } from "lucide-react";
import { projects } from "../data.js";
import { Link } from "../router.jsx";
import Reveal from "./Reveal.jsx";

function ProjectThumb({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt=""
        className="h-[135px] w-[130px] rounded-[6px] object-cover max-[809px]:h-[68px] max-[809px]:w-[90px]"
      />
    );
  }

  return (
    <span
      className="project-thumb flex h-[135px] w-[130px] items-end rounded-[6px] p-[14px] max-[809px]:h-[68px] max-[809px]:w-[90px] max-[809px]:p-[9px]"
      style={{ "--project-color": project.color }}
      aria-hidden="true"
    >
      <span className="text-[30px] font-black leading-none text-white max-[809px]:text-[20px]">
        {project.initials}
      </span>
    </span>
  );
}

export default function ProjectList({ navigate, limit }) {
  const items = limit ? projects.slice(0, limit) : projects;
  return (
    <div className="mt-[20px] space-y-0 max-[809px]:mt-[42px] max-[809px]:space-y-[32px]">
      {items.map((project, index) => (
        <Reveal key={project.title} delay={index * 55}>
          <Link
            href={project.href}
            navigate={navigate}
            className="list-row group grid h-[175px] grid-cols-[130px_minmax(0,1fr)_24px] items-center gap-[20px] max-[809px]:h-auto max-[809px]:grid-cols-[90px_minmax(0,1fr)] max-[809px]:gap-[12px]"
          >
            <ProjectThumb project={project} />
            <span>
              <span className="block text-[28px] font-semibold leading-tight text-white max-[809px]:text-[18px]">
                {project.title}
              </span>
              <span className="mt-[5px] block text-[17px] font-medium leading-[1.35] text-muted max-[809px]:text-[16px]">
                {project.type}
              </span>
            </span>
            <ArrowUpRight
              className="justify-self-end text-orange transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 max-[809px]:hidden"
              size={21}
            />
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";
import { experiences } from "../data.js";
import { Link } from "../router.jsx";
import Reveal from "./Reveal.jsx";

export default function ExperienceList({ navigate, limit }) {
  const items = limit ? experiences.slice(0, limit) : experiences;
  return (
    <div className="mt-[54px] space-y-[45px] max-[809px]:mt-[38px] max-[809px]:space-y-[30px]">
      {items.map((experience, index) => (
        <Reveal key={experience.title} delay={index * 70}>
          <Link
            href={experience.href}
            navigate={navigate}
            className="list-row group grid grid-cols-[minmax(0,1fr)_24px] gap-6"
          >
            <span>
              <span className="block text-[27px] font-bold leading-tight text-white max-[809px]:text-[20px]">
                {experience.title}
              </span>
              <span className="mt-[23px] block max-w-[480px] text-[17px] font-medium leading-[1.45] text-muted max-[809px]:mt-[15px] max-[809px]:text-[17px]">
                {experience.description}
              </span>
              <span className="mt-[19px] block text-[16px] font-medium text-muted">
                {experience.date}
              </span>
            </span>
            <ArrowUpRight
              className="mt-2 justify-self-end text-orange transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              size={21}
            />
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

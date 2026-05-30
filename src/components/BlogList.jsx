import { ArrowUpRight } from "lucide-react";
import { articles } from "../data.js";
import { Link } from "../router.jsx";
import Reveal from "./Reveal.jsx";

export default function BlogList({ navigate, limit }) {
  const items = limit ? articles.slice(0, limit) : articles;
  return (
    <div className="mt-[45px] space-y-[47px] max-[809px]:mt-[38px] max-[809px]:space-y-[34px]">
      {items.map((article, index) => (
        <Reveal key={article.slug} delay={index * 65}>
          <Link
            href={`/blog/${article.slug}`}
            navigate={navigate}
            className="list-row group grid grid-cols-[minmax(0,1fr)_24px] gap-6"
          >
            <span>
              <span className="block max-w-[510px] text-[27px] font-bold leading-[1.15] text-white max-[809px]:text-[21px]">
                {article.title}
              </span>
              <span className="mt-[17px] block max-w-[500px] text-[16px] font-medium leading-[1.45] text-muted max-[809px]:text-[16px]">
                {article.summary}
              </span>
              <span className="mt-[20px] flex items-center justify-between text-[16px] font-medium text-muted max-[809px]:items-start max-[809px]:gap-4">
                <span>{article.date}</span>
                <span>{article.read}</span>
              </span>
            </span>
            <ArrowUpRight
              className="mt-1 justify-self-end text-orange transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              size={21}
            />
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

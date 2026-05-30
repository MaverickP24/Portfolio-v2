import { articles } from "../data.js";
import ContactForm from "../components/ContactForm.jsx";
import Reveal from "../components/Reveal.jsx";

export default function ArticlePage({ slug }) {
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <div className="pt-4">
        <h1 className="text-[54px] font-black leading-none text-white">
          Page not found
        </h1>
        <p className="mt-6 text-[18px] text-muted">
          The requested page does not exist.
        </p>
      </div>
    );
  }

  return (
    <>
      <article>
        <Reveal>
          <img
            src={article.image}
            alt=""
            className="h-[440px] w-full rounded-[8px] object-cover max-[809px]:h-[230px]"
          />
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-[23px] flex items-center justify-between text-[16px] font-medium text-muted">
            <span>{article.date}</span>
            <span>{article.read}</span>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-[22px] text-[54px] font-black leading-[1.05] text-white max-[809px]:text-[35px]">
            {article.title}
          </h1>
        </Reveal>
        <div className="article-body mt-[62px] space-y-[38px] max-[809px]:mt-[42px]">
          {article.sections.map((section, index) => (
            <Reveal key={`${article.slug}-${index}`} delay={index * 60}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </article>
      <ContactForm />
    </>
  );
}

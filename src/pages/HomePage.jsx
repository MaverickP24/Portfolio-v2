import BlogList from "../components/BlogList.jsx";
import ContactForm from "../components/ContactForm.jsx";
import ExperienceList from "../components/ExperienceList.jsx";
import Hero from "../components/Hero.jsx";
import ProjectList from "../components/ProjectList.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import ToolGrid from "../components/ToolGrid.jsx";

export default function HomePage({ navigate }) {
  return (
    <>
      <Hero navigate={navigate} />
      <section className="mt-[96px] max-[809px]:mt-[76px]">
        <Reveal>
          <SectionHeading top="Recent" bottom="Projects" />
        </Reveal>
        <ProjectList navigate={navigate} limit={3} />
      </section>
      <section className="mt-[126px] max-[809px]:mt-[84px]">
        <Reveal>
          <SectionHeading top="2 Years Of" bottom="Experience" />
        </Reveal>
        <ExperienceList navigate={navigate} limit={3} />
      </section>
      <section className="mt-[116px] max-[809px]:mt-[84px]">
        <Reveal>
          <SectionHeading top="Tech" bottom="Stack" />
        </Reveal>
        <ToolGrid navigate={navigate} />
      </section>
      <section className="mt-[120px] max-[809px]:mt-[88px]">
        <Reveal>
          <SectionHeading top="Engineering" bottom="Blogs" />
        </Reveal>
        <BlogList navigate={navigate} limit={3} />
      </section>
      <ContactForm />
    </>
  );
}

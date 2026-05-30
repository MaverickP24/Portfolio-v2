import ContactForm from "../components/ContactForm.jsx";
import ProjectList from "../components/ProjectList.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

export default function ProjectsPage({ navigate }) {
  return (
    <>
      <Reveal>
        <SectionHeading top="Recent" bottom="Projects" />
      </Reveal>
      <ProjectList navigate={navigate} />
      <ContactForm />
    </>
  );
}

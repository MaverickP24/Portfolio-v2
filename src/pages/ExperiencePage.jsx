import ContactForm from "../components/ContactForm.jsx";
import ExperienceList from "../components/ExperienceList.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

export default function ExperiencePage({ navigate }) {
  return (
    <>
      <Reveal>
        <SectionHeading top="2 Years Of" bottom="Experience" />
      </Reveal>
      <ExperienceList navigate={navigate} />
      <ContactForm />
    </>
  );
}

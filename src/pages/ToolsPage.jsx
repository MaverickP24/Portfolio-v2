import ContactForm from "../components/ContactForm.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import ToolGrid from "../components/ToolGrid.jsx";

export default function ToolsPage({ navigate }) {
  return (
    <>
      <Reveal>
        <SectionHeading top="Premium" bottom="Tools" />
      </Reveal>
      <ToolGrid navigate={navigate} />
      <ContactForm />
    </>
  );
}

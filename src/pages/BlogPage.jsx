import BlogList from "../components/BlogList.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

export default function BlogPage({ navigate }) {
  return (
    <>
      <Reveal>
        <SectionHeading top="Engineering" bottom="Blogs" />
      </Reveal>
      <BlogList navigate={navigate} />
      <ContactForm />
    </>
  );
}

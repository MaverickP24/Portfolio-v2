import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { contactEmail } from "../data.js";

export default function ContactForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name") || "Portfolio visitor";
    const email = form.get("email") || "";
    const budget = form.get("budget") || "Not specified";
    const message = form.get("message") || "";
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBudget: ${budget}\n\n${message}`,
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="mt-[112px] max-[809px]:mt-[84px]">
      <Reveal>
        <SectionHeading top="Let's Work" bottom="Together" />
      </Reveal>
      <Reveal delay={90}>
        <form
          className="mt-[58px] grid gap-[18px] max-[809px]:mt-[40px]"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-2 gap-[20px] max-[809px]:grid-cols-1">
            <label className="field-label">
              Name
              <input name="name" type="text" placeholder="Your Name" required />
            </label>
            <label className="field-label">
              Email
              <input
                name="email"
                type="email"
                placeholder="Your@email.com"
                required
              />
            </label>
          </div>
          <label className="field-label">
            Budget
            <select name="budget" defaultValue="">
              <option value="" disabled>
                Select...
              </option>
              <option>&lt;$3k</option>
              <option>$3k - $5k</option>
              <option>$5k - $10k</option>
              <option>&gt;$10k</option>
            </select>
          </label>
          <label className="field-label">
            Message
            <textarea name="message" placeholder="Message" rows="4" required />
          </label>
          <button
            type="submit"
            className="h-[40px] rounded-[7px] bg-orange text-[14px] font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#f28152] focus:outline-none focus:ring-2 focus:ring-orange/50"
          >
            Send Email
          </button>
        </form>
      </Reveal>
      <p className="mt-[154px] text-center text-[16px] font-medium text-muted max-[809px]:mt-[92px]">
        Built by Pratyush Parida
      </p>
    </section>
  );
}

export default function SectionHeading({ top, bottom, className = "" }) {
  return (
    <h2
      className={`section-heading text-[94px] font-bold uppercase leading-none text-white max-[809px]:text-center max-[809px]:text-[43px] max-[809px]:leading-[0.9] ${className}`}
    >
      <span className="block">{top}</span>
      <span className="block text-dim">{bottom}</span>
    </h2>
  );
}

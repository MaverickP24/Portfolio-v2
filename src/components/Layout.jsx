import FloatingNav from "./FloatingNav.jsx";
import ProfileCard from "./ProfileCard.jsx";

export default function Layout({ path, navigate, children }) {
  return (
    <>
      <FloatingNav path={path} navigate={navigate} />
      <main className="mx-auto grid w-full max-w-[1080px] grid-cols-1 gap-[52px] px-5 pb-[120px] pt-[160px] max-[809px]:max-w-[390px] max-[809px]:gap-[42px] max-[809px]:px-5 max-[809px]:pb-[90px] max-[809px]:pt-[102px] lg:grid-cols-[344px_minmax(0,666px)] lg:px-0">
        <ProfileCard />
        <section className="min-w-0">{children}</section>
      </main>
    </>
  );
}

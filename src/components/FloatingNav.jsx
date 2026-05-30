import {
  BriefcaseBusiness,
  Folder,
  Home,
  PencilLine,
  Wrench,
} from "lucide-react";
import { navItems } from "../data.js";
import { Link } from "../router.jsx";

const icons = {
  Home,
  Projects: Folder,
  Experience: BriefcaseBusiness,
  Tools: Wrench,
  Blogs: PencilLine,
};

export default function FloatingNav({ path, navigate }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed left-1/2 top-[30px] z-50 flex h-[49px] -translate-x-1/2 items-center gap-[24px] rounded-[16px] border border-white/5 bg-[#1f1e1d]/95 px-[27px] shadow-glow backdrop-blur-xl max-[809px]:top-5 max-[809px]:h-[48px] max-[809px]:gap-[25px] max-[809px]:px-[26px]"
    >
      {navItems.map((item) => {
        const Icon = icons[item.label];
        const active =
          item.href === "/" ? path === "/" : path.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            navigate={navigate}
            title={item.label}
            ariaLabel={item.label}
            className={`nav-icon ${active ? "is-active" : ""}`}
          >
            <Icon aria-hidden="true" size={20} strokeWidth={2.1} />
          </Link>
        );
      })}
    </nav>
  );
}

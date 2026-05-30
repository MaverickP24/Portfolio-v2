import { useEffect, useMemo, useState } from "react";

const normalizePath = (path) => {
  if (!path || path === "") return "/";
  const clean = path.replace(/\/+$/, "");
  return clean || "/";
};

export function useRoute() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  const navigate = useMemo(
    () => (href) => {
      const url = new URL(href, window.location.origin);
      const nextPath = normalizePath(url.pathname);
      if (nextPath === path) return;
      window.history.pushState({}, "", url.pathname);
      setPath(nextPath);
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [path],
  );

  return { path, navigate };
}

export function Link({ href, navigate, children, className, title, ariaLabel }) {
  const isInternal = href?.startsWith("/");

  if (!isInternal) {
    return (
      <a
        href={href}
        className={className}
        title={title}
        aria-label={ariaLabel}
        target={href?.startsWith("mailto:") ? undefined : "_blank"}
        rel={href?.startsWith("mailto:") ? undefined : "noreferrer"}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={className}
      title={title}
      aria-label={ariaLabel}
      onClick={(event) => {
        event.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </a>
  );
}

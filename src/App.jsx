import { useEffect } from "react";
import Layout from "./components/Layout.jsx";
import { articles } from "./data.js";
import { useRoute } from "./router.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import ExperiencePage from "./pages/ExperiencePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import ToolsPage from "./pages/ToolsPage.jsx";

function resolveTitle(path) {
  if (path === "/") return "Pratyush Parida";
  if (path === "/projects") return "Pratyush Parida | Projects";
  if (path === "/experience") return "Pratyush Parida | Experience";
  if (path === "/tools") return "Pratyush Parida | Tech Stack";
  if (path === "/blog") return "Pratyush Parida | Blogs";
  if (path.startsWith("/blog/")) {
    const slug = path.replace("/blog/", "");
    const article = articles.find((item) => item.slug === slug);
    return article ? `${article.title} - Pratyush Parida` : "Pratyush Parida";
  }
  return "Pratyush Parida";
}

export default function App() {
  const { path, navigate } = useRoute();

  useEffect(() => {
    document.title = resolveTitle(path);
  }, [path]);

  let page = <HomePage navigate={navigate} />;
  if (path === "/projects") page = <ProjectsPage navigate={navigate} />;
  if (path === "/experience") page = <ExperiencePage navigate={navigate} />;
  if (path === "/tools") page = <ToolsPage navigate={navigate} />;
  if (path === "/blog") page = <BlogPage navigate={navigate} />;
  if (path.startsWith("/blog/")) {
    page = <ArticlePage slug={path.replace("/blog/", "")} />;
  }

  return (
    <Layout path={path} navigate={navigate}>
      {page}
    </Layout>
  );
}

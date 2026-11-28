import { useEffect, useState } from "react";
import Docs from "./components/Docs";
import Landing from "./components/Landing";

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return hash;
}

export default function App() {
  const hash = useHash();
  const isDocs = hash.startsWith("#/docs");

  useEffect(() => {
    if (isDocs) {
      document.title = "OpenDataLoader PDF 文档";
      return;
    }

    document.title = "OpenDataLoader PDF — 面向 AI 数据的 PDF 解析器";
    const id = hash.startsWith("#") ? hash.slice(1) : "";
    if (!id || id.startsWith("/")) {
      window.scrollTo({ top: 0 });
      return;
    }
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
  }, [hash, isDocs]);

  if (isDocs) {
    const slug = hash.replace(/^#\/docs\/?/, "").split("?")[0] || "intro";
    return <Docs slug={slug} />;
  }

  return <Landing />;
}

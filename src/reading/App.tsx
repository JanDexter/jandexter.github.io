import { Routes, Route } from "react-router";
import { ArticleIndex } from "./pages/ArticleIndex";
import { ArticlePage } from "./pages/ArticlePage";
import { NotFound } from "./pages/NotFound";
import type { Article } from "@/shared/lib/types";

interface AppProps {
  articles?: Article[];
}

export default function App({ articles = [] }: AppProps) {
  return (
    <Routes>
      <Route path="/" element={<ArticleIndex articles={articles} />} />
      <Route path="/:slug" element={<ArticlePage articles={articles} />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

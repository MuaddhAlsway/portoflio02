import { articles } from "@/data/content";
import ArticleDetail from "./ArticleDetail";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <ArticleDetail params={params} />;
}

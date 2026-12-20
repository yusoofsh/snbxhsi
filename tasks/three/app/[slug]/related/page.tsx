import ArticleRelatedList from "@/lib/components/article-related-list";

export default async function Page({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;

  return <ArticleRelatedList slug={slug} />;
}

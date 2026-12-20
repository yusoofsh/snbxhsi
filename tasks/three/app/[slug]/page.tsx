import ArticleDetail from "@/lib/components/article-detail";

export default async function Page({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;

  return <ArticleDetail slug={slug} />;
}

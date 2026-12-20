import type SearchParams from "@/lib/types/search-params";
import Main from "@/lib/components/main";
import Header from "@/lib/components/header";

export default async function Home({
  searchParams,
}: Readonly<{ searchParams: Promise<SearchParams> }>) {
  const { sort } = await searchParams;

  return (
    <>
      <Header />
      <Main sort={sort} />
    </>
  );
}

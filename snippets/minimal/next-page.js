import { Suspense } from "react";
import { connection } from "next/server";
import { BuildFree } from "buildfree";

async function Products() {
  await connection(); // run on every visit, not only when you build

  const buildfree = new BuildFree({ apiKey: "cms_live_paste-your-api-key-here" });

  const result = await buildfree.getRecords({
    projectSlug: "your-project-slug", // your project's slug
    collectionSlug: "products", // your collection's slug
  });
  console.log(JSON.stringify(result, null, 2)); // appears in the terminal where npm run dev is running

  return <p>Look at your terminal to see your products.</p>;
}

export default function Home() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Products />
    </Suspense>
  );
}

import { Suspense } from "react";
import { connection } from "next/server";
import { getBuildFree, projectSlug } from "../lib/buildfree";
import ContactForm from "./ContactForm";

// This part runs on the server, so it can use the buildfree package directly.
async function Products() {
  await connection(); // fetch fresh content every time someone opens the page, not only when you build

  const products = await getBuildFree().getRecords({
    projectSlug,
    collectionSlug: "products", // CHANGE ME if your collection has another name
  });

  if (products.data.length === 0) return <p>No products yet.</p>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
      {products.data.map((item) => (
        <div key={item.recordId} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 12 }}>
          {item.media?.[0]?.url && <img src={item.media[0].url} alt={item.data.name} style={{ width: "100%", borderRadius: 8 }} />}
          <h3>{item.data.name}</h3>
          <p>₹{item.data.price}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16, fontFamily: "sans-serif" }}>
      <h1>My Shop</h1>
      <Suspense fallback={<p>Loading products…</p>}>
        <Products />
      </Suspense>
      <ContactForm />
    </main>
  );
}

import { useEffect } from "react";
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: "cms_live_paste-your-api-key-here" });

export default function App() {
  useEffect(() => {
    buildfree
      // projectSlug = your project's slug, collectionSlug = your collection's slug
      .getRecords({ projectSlug: "your-project-slug", collectionSlug: "products" })
      .then((result) => console.log(result));
  }, []);

  return <p>Open the console (press F12) to see your products.</p>;
}

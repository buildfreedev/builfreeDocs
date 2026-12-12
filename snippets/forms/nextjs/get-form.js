"use client";

import { useEffect } from "react";
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: "cms_live_paste-your-api-key-here" });

export default function App() {
  useEffect(() => {
    buildfree
      // projectSlug = your project's slug, formSlug = your form's slug
      .getForm({ projectSlug: "your-project-slug", formSlug: "contact-form" })
      .then((form) => console.log(form));
  }, []);

  return <p>Open the console (press F12) to see your form.</p>;
}

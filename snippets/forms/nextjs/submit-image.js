"use client";

import { useState } from "react";
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: "cms_live_paste-your-api-key-here" });

export default function App() {
  const [preview, setPreview] = useState("");

  async function onChoose(event) {
    const file = event.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file)); // show the image

    const result = await buildfree.submitForm({
      projectSlug: "your-project-slug", // your project's slug
      formSlug: "photo-form", // your form's slug
      data: { name: "Test Customer" },
      files: [{ fieldname: "photo", file }],
    });
    console.log(result);
  }

  return (
    <>
      <p>Choose an image. It is sent to BuildFree, and the result appears in the console (press F12).</p>
      <input type="file" accept="image/*" onChange={onChoose} />
      <p>{preview && <img src={preview} width="200" alt="" />}</p>
    </>
  );
}

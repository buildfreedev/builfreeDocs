"use client";

import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: "cms_live_paste-your-api-key-here" });

export default function App() {
  async function send() {
    const result = await buildfree.submitForm({
      projectSlug: "your-project-slug", // your project's slug
      formSlug: "contact-form", // your form's slug
      data: { name: "Test Customer", email: "test@example.com", message: "Hello from my page!" },
    });
    console.log(result);
  }

  return (
    <>
      <button onClick={send}>Send a test message</button>
      <p>Click the button, then open the console (press F12) to see the result.</p>
    </>
  );
}

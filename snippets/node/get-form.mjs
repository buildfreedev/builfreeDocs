// Shows a form you built in BuildFree: its name and the fields it expects.
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY });
const projectSlug = process.env.BUILDFREE_PROJECT;

const form = await buildfree.getForm({
  projectSlug,
  formSlug: "contact-form", // CHANGE ME to your form's slug
});

console.log("Full answer from BuildFree:");
console.log(JSON.stringify(form, null, 2));

// If the answer has a list of fields, show it in plain words
const fields = form.fields ?? form.data?.fields ?? form.form?.fields ?? [];
if (fields.length > 0) {
  console.log("\nThis form expects:");
  for (const field of fields) {
    console.log(`- ${field.name}  (${field.type}${field.required ? ", required" : ""})`);
  }
}

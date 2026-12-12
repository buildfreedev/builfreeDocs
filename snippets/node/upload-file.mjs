// Sends a form that has a file upload field. It makes a tiny sample file for you, so there is nothing to download.
// Your form needs a File field (here called "resume") — CHANGE ME below to match your form.
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY });
const projectSlug = process.env.BUILDFREE_PROJECT;

// A sample file made on the spot. To send a real file instead, use:
//   import { readFile } from "node:fs/promises";
//   new File([await readFile("./resume.pdf")], "resume.pdf", { type: "application/pdf" })
const sampleFile = new File(["Hello from BuildFree!"], "hello.txt", { type: "text/plain" });

const result = await buildfree.submitForm({
  projectSlug,
  formSlug: "application-form", // CHANGE ME to your form's slug
  data: { name: "Test Customer" }, // CHANGE ME: the other fields of your form
  files: [{ fieldname: "resume", file: sampleFile }], // CHANGE ME: "resume" = the file field's name
});

console.log(result.success ? "✓ Form and file sent!" : "✗ The form was not accepted");
console.log("Message from BuildFree:", result.message);
console.log("Submission id:", result.submissionId);
console.log("File sent:", sampleFile.name, `(${sampleFile.size} bytes)`);

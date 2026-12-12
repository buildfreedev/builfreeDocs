// Sends a test message through your contact form.
// Look for "Test Customer" in BuildFree → your project → Forms → contact-form → Submissions.
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY });
const projectSlug = process.env.BUILDFREE_PROJECT;

const result = await buildfree.submitForm({
  projectSlug,
  formSlug: "contact-form", // CHANGE ME to your form's slug
  data: {
    // CHANGE ME: each key must match a field name in your form
    name: "Test Customer",
    email: "test@example.com",
    message: "Hello from my terminal!",
  },
});

console.log(result.success ? "✓ Form sent!" : "✗ The form was not accepted");
console.log("Message from BuildFree:", result.message);
console.log("Submission id:", result.submissionId);

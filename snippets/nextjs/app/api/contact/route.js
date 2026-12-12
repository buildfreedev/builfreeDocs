import { getBuildFree, projectSlug } from "../../../lib/buildfree";

// Receives the contact form and sends it to BuildFree with the package.
export async function POST(request) {
  const { name, email, message } = await request.json();
  const result = await getBuildFree().submitForm({
    projectSlug,
    formSlug: "contact-form", // CHANGE ME to your form's slug
    data: { name, email, message }, // each key must match a field name in your form
  });
  return Response.json(result);
}

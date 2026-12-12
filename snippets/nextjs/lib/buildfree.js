// One place that creates the BuildFree client. It runs only on the server,
// so your API key is never sent to a visitor's browser.
import { BuildFree } from "buildfree";

// Next.js reads BUILDFREE_API_KEY and BUILDFREE_PROJECT from your .env.local file.
export const getBuildFree = () => new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY });
export const projectSlug = process.env.BUILDFREE_PROJECT;

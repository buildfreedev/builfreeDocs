import { BuildFree } from 'buildfree'

// The one place that creates the BuildFree client. Your key and project come from the .env file.
let client
export const getBuildFree = () => (client ??= new BuildFree({ apiKey: import.meta.env.VITE_BUILDFREE_API_KEY }))
export const projectSlug = import.meta.env.VITE_BUILDFREE_PROJECT

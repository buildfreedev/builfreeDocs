import { FieldTable } from "./Blocks";

// "What do I type in the code?" — shown in one place only: the package step, where code first asks for slugs.
const ROWS = [
  ["projectSlug", "Your PROJECT name, as a slug", "Sweet Crumbs Website → sweet-crumbs-website"],
  ["collectionSlug", "Your COLLECTION name, as a slug", "Products → products"],
  ["formSlug", "Your FORM name, as a slug", "Contact Form → contact-form"],
];

const SlugGuide = () => (
  <div className="rounded-xl border border-indigo-200 bg-white p-5">
    <p className="eyebrow mb-2 !text-indigo-600">What do I type in the code?</p>
    <p className="mb-4 max-w-2xl text-slate-600">
      <strong className="text-slate-900">Project name = project slug. Collection name = collection slug. Form name = form slug.</strong>{" "}
      A slug is just the name written in small letters, with <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px]">-</code> instead of
      spaces. Always copy it from BuildFree, exactly as shown.
    </p>
    <FieldTable head={["In the code", "What to type", "Example"]} rows={ROWS} />
  </div>
);

export default SlugGuide;

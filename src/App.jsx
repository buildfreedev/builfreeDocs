import { useEffect, useState } from "react";
import { FiCheckCircle, FiPlayCircle, FiHelpCircle, FiExternalLink, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import DemoVideo from "./components/DemoVideo";
import PaymentGuide from "./components/PaymentGuide";
import { SdkGuide, Platforms, UseAi } from "./components/WebsiteGuide";
import { Note, CodeBlock, KeyValue, FieldTable } from "./components/Blocks";
import { DEMOS } from "./content/demos";
import { WORDS, SECTIONS, RECIPE, FAQ } from "./content/guide";
import { LOGIN_URL } from "./content/links";

// The guide shows one step at a time. Click a step in the menu (or press
// Next / Previous) and only that step's explanation is on screen.
//   Phase 1: set up BuildFree  ->  Phase 2: integrate it with your website
//   ->  Phase 3: extras  ->  Phase 4: let an AI tool help
// Payments follow the same order as the work: link Razorpay in Phase 1, then take payments on the
// website in Phase 2, right after the website is connected.
// Step numbers are worked out from the lists below, so adding or removing a step renumbers the rest.
const byId = (ids) => ids.map((id) => SECTIONS.find((s) => s.id === id));
const SETUP = byId(["account", "collection", "entry", "apikey", "website", "payments"]);
const EXTRAS = byId(["form", "team", "billing"]);
const SDK_STEP = SETUP.length + 1; // install the buildfree package comes right after set-up
const WEBSITE_STEP = SDK_STEP + 1; // then integrate it with your website
const PAY_STEP = WEBSITE_STEP + 1; // then take payments on that website
const STEP_OF = (section) => {
  const i = SETUP.indexOf(section);
  return i >= 0 ? i + 1 : PAY_STEP + 1 + EXTRAS.indexOf(section);
};

// Every page in reading order. `group` is the menu heading it sits under.
const PAGES = [
  { id: "start", group: "", title: "Start here" },
  ...SETUP.map((s) => ({ id: s.id, group: "Phase 1 · Set up BuildFree", title: `${STEP_OF(s)}. ${s.title}`, section: s })),
  { id: "sdk", group: "Phase 2 · Your website", title: `${SDK_STEP}. Install the BuildFree package` },
  { id: "connect", group: "Phase 2 · Your website", title: `${WEBSITE_STEP}. Integrate BuildFree with your site` },
  { id: "payment-data", group: "Phase 2 · Your website", title: `${PAY_STEP}. Take payments on your website` },
  ...EXTRAS.map((s) => ({ id: s.id, group: "Phase 3 · Add more", title: `${STEP_OF(s)}. ${s.title}`, section: s })),
  { id: "ai", group: "Phase 4 · AI tools", title: "Let an AI tool build it" },
  { id: "recipe", group: "Help", title: "Full example" },
  { id: "faq", group: "Help", title: "Problems & answers" },
];

const ROADMAP = [
  { phase: "Phase 1", tint: "bg-sage", title: "Set up BuildFree", text: "Sign in, make a project, add your content, create your key and connect payments.", steps: `Steps 1–${SETUP.length}`, go: "account" },
  { phase: "Phase 2", tint: "bg-lilac", title: "Integrate with your site", text: "Install the buildfree package, connect your HTML, React, Next.js, Angular or WordPress site, then take payments.", steps: `Steps ${SDK_STEP}–${PAY_STEP}`, go: "sdk" },
  { phase: "Phase 3", tint: "bg-butter", title: "Add more", text: "Contact forms, team members and your plan.", steps: `Steps ${PAY_STEP + 1}–${PAY_STEP + EXTRAS.length}`, go: "form" },
  { phase: "Phase 4", tint: "bg-blush", title: "Or let AI do it", text: "Copy a prompt into Claude, ChatGPT or Cursor.", steps: "Optional", go: "ai" },
];

// Button that opens the BuildFree sign-in page
const OpenApp = () => (
  <a
    href={LOGIN_URL}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-slate-50 transition hover:bg-indigo-500"
  >
    Sign in to BuildFree <FiExternalLink size={16} />
  </a>
);

const Start = ({ go }) => (
  <section className="py-6">
    <p className="eyebrow mb-4">Getting started</p>
    <h1 className="mb-6 max-w-3xl text-slate-900">
      Your content, on any website. <em>In plain steps.</em>
    </h1>
    <p className="mb-8 max-w-2xl text-lg text-slate-600">
      BuildFree is where you keep everything your website shows — products, blog posts, photos, contact forms and
      payments. You fill it in with simple forms, and your website reads it automatically. Click a step in the menu, or
      press Next at the bottom, and follow them in order. Each step has a short video.
    </p>

    <div className="mb-10">
      <OpenApp />
    </div>

    <p className="eyebrow mb-3">Your journey</p>
    <ol className="mb-12 grid gap-4 md:grid-cols-2">
      {ROADMAP.map((r) => (
        <li key={r.phase}>
          <button
            type="button"
            onClick={() => go(r.go)}
            className={`h-full w-full rounded-2xl border border-transparent p-6 text-left transition hover:border-indigo-500 ${r.tint}`}
          >
            <span className="eyebrow mb-3 flex items-center justify-between !text-slate-700">
              {r.phase}
              <span>{r.steps}</span>
            </span>
            <span className="mb-1 block text-xl font-medium text-slate-900">{r.title}</span>
            <span className="block text-sm text-slate-700">{r.text}</span>
          </button>
        </li>
      ))}
    </ol>

    <div className="mb-12 rounded-2xl bg-mist p-6">
      <p className="eyebrow mb-3 !text-slate-700">The whole idea in one line</p>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {["Account", "Project", "Collection", "Entries", "API key", "Your website"].map((s, i, all) => (
          <span key={s} className="flex items-center gap-2">
            <span className="rounded-full bg-white px-3 py-1 font-medium text-indigo-700 shadow-sm">{s}</span>
            {i < all.length - 1 && <span className="text-indigo-300">→</span>}
          </span>
        ))}
      </div>
    </div>

    <p className="eyebrow mb-3">Words you will see</p>
    <div className="grid gap-3 sm:grid-cols-2">
      {WORDS.map(([word, meaning]) => (
        <div key={word} className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="font-semibold text-slate-900">{word}</p>
          <p className="text-sm text-slate-600">{meaning}</p>
        </div>
      ))}
    </div>
  </section>
);

// Step 1: sign in and make a project, on one colourful page
const GetStarted = ({ section }) => (
  <section className="py-6">
    <p className="eyebrow mb-3">Step 1</p>
    <h2 className="mb-3 text-slate-900">{section.title}</h2>
    <p className="mb-8 max-w-2xl text-lg text-slate-600">{section.intro}</p>

    <div className="relative mb-8 overflow-hidden rounded-3xl border border-indigo-500/30 bg-slate-50 p-7 sm:p-10">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 h-60 w-60 rounded-full bg-indigo-500/10 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#22d3ee 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-600">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Takes about a minute
          </span>
          <p className="mb-2 text-2xl font-semibold text-slate-900">Open BuildFree and sign in</p>
          <p className="text-slate-600">New here? Pick “Register” on the same page. Then come back for step 2.</p>
        </div>
        <div className="shrink-0">
          <a
            href={LOGIN_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-2xl bg-indigo-500 px-8 py-4 text-lg font-semibold text-slate-50 shadow-xl shadow-indigo-500/30 ring-4 ring-indigo-500/15 transition hover:-translate-y-0.5 hover:bg-indigo-400"
          >
            Sign in to BuildFree
            <FiArrowRight className="transition group-hover:translate-x-1" size={20} />
          </a>
          <p className="mt-3 text-center font-mono text-xs text-slate-500">app.buildfree.dev</p>
        </div>
      </div>
    </div>

    <ol className="mb-8 grid gap-4 sm:grid-cols-3">
      {section.quick.map(([title, text], i) => (
        <li key={title} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-500/60">
          <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-slate-50">
            {i + 1}
          </span>
          <p className="mb-1 font-semibold text-slate-900">{title}</p>
          <p className="text-sm text-slate-600">{text}</p>
        </li>
      ))}
    </ol>

    <p className="mb-8 rounded-xl border border-dashed border-slate-300 px-5 py-3 text-sm text-slate-600">
      Project name example: <strong className="font-mono text-indigo-600">{section.example}</strong>
    </p>

    <div className="max-w-4xl">
      <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-slate-500">
        <FiPlayCircle /> Watch how it's done
      </p>
      <DemoVideo demo={DEMOS[section.demo]} />
    </div>
  </section>
);

// One numbered step of the guide (steps, video, example, code)
const Section = ({ section }) => (
  <section className="py-6">
    <p className="eyebrow mb-3">Step {STEP_OF(section)}</p>
    <h2 className="mb-4 text-slate-900">{section.title}</h2>
    <p className="mb-8 max-w-2xl text-lg text-slate-600">{section.intro}</p>

    <div className="space-y-8">
      <div className="max-w-2xl space-y-5">
        {section.steps && (
          <ol className="space-y-3">
            {section.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span className="text-slate-700">{step}</span>
              </li>
            ))}
          </ol>
        )}
        {section.groups &&
          section.groups.map((g, gi) => {
            const before = section.groups.slice(0, gi).reduce((n, x) => n + x.steps.length, 0);
            return (
              <div key={g.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="mb-3 font-semibold text-slate-900">{g.title}</p>
                <ol className="space-y-3">
                  {g.steps.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                        {before + i + 1}
                      </span>
                      <span className="text-slate-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        {section.statuses && (
          <div>
            <h3 className="mb-2 font-semibold text-slate-900">{section.statuses.title}</h3>
            <FieldTable head={["Status", "What to do"]} rows={section.statuses.rows} />
          </div>
        )}
        {section.details && (
          <div>
            <h3 className="mb-2 font-semibold text-slate-900">{section.details.title}</h3>
            <KeyValue rows={section.details.rows} />
          </div>
        )}
        {section.tip && <Note type="tip">{section.tip}</Note>}
        {section.warn && <Note type="warn">{section.warn}</Note>}
      </div>

      {section.demo && (
        <div className="max-w-4xl">
          <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-slate-500">
            <FiPlayCircle /> Watch how it's done
          </p>
          <DemoVideo demo={DEMOS[section.demo]} />
        </div>
      )}
    </div>

    <div className="mt-8 space-y-6">
      {section.example && (
        <div>
          <h3 className="mb-2 font-semibold text-slate-900">{section.example.title}</h3>
          <KeyValue rows={section.example.rows} />
        </div>
      )}

      {section.fieldTypes && (
        <div>
          <h3 className="mb-2 font-semibold text-slate-900">Which field type should I pick?</h3>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-2 font-medium">Type</th>
                  <th className="px-4 py-2 font-medium">Use it for</th>
                  {section.fieldTypes[0].length > 2 && <th className="px-4 py-2 font-medium">Example</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {section.fieldTypes.map((row) => (
                  <tr key={row[0]}>
                    <td className="px-4 py-2 font-medium text-slate-900">{row[0]}</td>
                    <td className="px-4 py-2 text-slate-600">{row[1]}</td>
                    {row[2] && <td className="px-4 py-2 font-mono text-xs text-slate-500">{row[2]}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {section.more && (
        <div>
          <h3 className="mb-2 font-semibold text-slate-900">More ideas</h3>
          <KeyValue rows={section.more} />
        </div>
      )}

      {section.code && (
        <details>
          <summary className="cursor-pointer text-sm font-medium text-indigo-600">For developers: show the code</summary>
          <div className="mt-3">
            <CodeBlock code={section.code} />
          </div>
        </details>
      )}
    </div>
  </section>
);

const Recipe = () => (
  <section className="py-6">
    <p className="eyebrow mb-3">Help</p>
    <h2 className="mb-4 text-slate-900">{RECIPE.title}</h2>
    <p className="mb-8 max-w-2xl text-lg text-slate-600">{RECIPE.story}</p>
    <ol className="relative space-y-5 border-l border-slate-300 pl-7">
      {RECIPE.steps.map(([label, text]) => (
        <li key={label} className="relative">
          <FiCheckCircle className="absolute top-0.5 -left-[38px] rounded-full bg-white text-indigo-600" size={20} />
          <p className="font-semibold text-slate-900">{label}</p>
          <p className="text-slate-600">{text}</p>
        </li>
      ))}
    </ol>
  </section>
);

const Faq = () => (
  <section className="py-6">
    <p className="eyebrow mb-3">Help</p>
    <h2 className="mb-8 flex items-center gap-3 text-slate-900">
      <FiHelpCircle className="shrink-0" size={28} /> Problems &amp; answers
    </h2>
    <div className="space-y-2">
      {FAQ.map(([q, a]) => (
        <details key={q} className="group rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer list-none font-medium text-slate-900">
            <span className="mr-2 text-indigo-600 group-open:hidden">+</span>
            <span className="mr-2 hidden text-indigo-600 group-open:inline">−</span>
            {q}
          </summary>
          <p className="mt-2 text-slate-600">{a}</p>
        </details>
      ))}
    </div>
  </section>
);

// What to draw for a page
const renderPage = (page, go) => {
  if (page.id === "account") return <GetStarted section={page.section} />;
  if (page.section) return <Section section={page.section} />;
  switch (page.id) {
    case "start":
      return <Start go={go} />;
    case "sdk":
      return <SdkGuide step={SDK_STEP} />;
    case "connect":
      return <Platforms step={WEBSITE_STEP} />;
    case "payment-data":
      return <PaymentGuide step={PAY_STEP} connectStep={STEP_OF(SETUP.find((s) => s.id === "payments"))} />;
    case "ai":
      return <UseAi />;
    case "recipe":
      return <Recipe />;
    default:
      return <Faq />;
  }
};

// The page named in the address (#collection), or the first page
const pageFromHash = () => {
  const id = window.location.hash.slice(1);
  return PAGES.some((p) => p.id === id) ? id : "start";
};

const App = () => {
  const [pageId, setPageId] = useState(pageFromHash);
  const index = PAGES.findIndex((p) => p.id === pageId);
  const page = PAGES[index];
  const prev = PAGES[index - 1];
  const next = PAGES[index + 1];

  // Keep the address bar and the Back button in step with the menu
  useEffect(() => {
    const onHash = () => setPageId(pageFromHash());
    window.addEventListener("popstate", onHash);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("popstate", onHash);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const go = (id) => {
    window.history.pushState(null, "", `#${id}`);
    setPageId(id);
    window.scrollTo({ top: 0 });
  };

  const sidebar = (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-white">
      <button type="button" onClick={() => go("start")} className="flex items-center gap-3 px-5 py-5 text-left" aria-label="BuildFree docs home">
        <img src="/logo-mark-dark.svg" alt="" width="22" height="25" />
        <span>
          <span className="block text-sm font-semibold text-slate-900">BuildFree</span>
          <span className="block text-xs text-slate-400">Docs</span>
        </span>
      </button>

      <nav className="flex-1 overflow-y-auto px-3 py-2">
        {PAGES.map((p, i) => (
          <div key={p.id}>
            {p.group && p.group !== PAGES[i - 1]?.group && <p className="eyebrow mt-5 mb-2 px-3">{p.group}</p>}
            <button
              type="button"
              onClick={() => go(p.id)}
              aria-current={p.id === page.id ? "page" : undefined}
              className={`mb-0.5 block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                p.id === page.id
                  ? "bg-indigo-50 font-medium text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {p.title}
            </button>
          </div>
        ))}
      </nav>

      <div className="space-y-1 border-t border-slate-100 p-3 text-sm">
        <a
          href="https://www.npmjs.com/package/buildfree"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          npm package <FiExternalLink size={14} />
        </a>
        <a
          href="https://buildfree.dev"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          buildfree.dev <FiExternalLink size={14} />
        </a>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Desktop: fixed sidebar, like the dashboard */}
      <div className="fixed inset-y-0 left-0 hidden lg:block">{sidebar}</div>

      <div className="lg:pl-64">
        {/* Phones: a top bar with a step picker */}
        <header className="sticky top-0 z-50 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <button type="button" onClick={() => go("start")} className="flex items-center gap-2.5" aria-label="BuildFree docs home">
            <img src="/logo-mark-dark.svg" alt="" width="20" height="23" />
            <span className="font-semibold text-slate-900">BuildFree</span>
          </button>
          <select
            value={page.id}
            onChange={(e) => go(e.target.value)}
            className="ml-auto max-w-48 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700"
            aria-label="Choose a step"
          >
            {PAGES.map(({ id, title }) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        </header>

        <main className="mx-auto max-w-4xl px-5 pt-6 pb-24 lg:px-10 lg:pt-10">
          <div key={page.id}>{renderPage(page, go)}</div>

          {/* Previous / Next */}
          <div className="mt-12 flex items-stretch justify-between gap-3 border-t border-slate-200 pt-8">
            {prev ? (
              <button
                type="button"
                onClick={() => go(prev.id)}
                className="flex max-w-[48%] items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 text-left text-sm transition hover:border-indigo-500"
              >
                <FiArrowLeft className="shrink-0" />
                <span className="min-w-0">
                  <span className="eyebrow block">Previous</span>
                  <span className="block font-medium text-slate-900">{prev.title}</span>
                </span>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button
                type="button"
                onClick={() => go(next.id)}
                className="ml-auto flex max-w-[48%] items-center gap-3 rounded-xl bg-indigo-600 px-5 py-3 text-right text-sm text-white transition hover:bg-indigo-700"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-[0.7rem] uppercase tracking-widest opacity-70">Next</span>
                  <span className="block font-medium">{next.title}</span>
                </span>
                <FiArrowRight className="shrink-0" />
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;

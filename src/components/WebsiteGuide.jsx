import { useState } from "react";
import { FaHtml5, FaReact, FaAngular, FaWordpress } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import { FiDownload, FiFileText, FiCheckCircle, FiAlertTriangle, FiPlayCircle, FiExternalLink } from "react-icons/fi";
import DemoVideo from "./DemoVideo";
import SlugGuide from "./SlugGuide";
import { H3, Note, CodeBlock, Cmd, Output, KeyValue, FieldTable, BigSteps, PartHeader } from "./Blocks";
import { DEMOS } from "../content/demos";
import {
  KIT_URL,
  AI_FILE_URL,
  NPM_URL,
  SDK,
  HOW_IT_FITS,
  PLATFORMS,
  ADVANCED,
  FILES,
  CUSTOMISE,
  AI_TOOLS,
  AI_STEPS,
  PROMPTS,
  AI_RULES,
} from "../content/website";

const ICONS = { html: FaHtml5, react: FaReact, nextjs: SiNextdotjs, angular: FaAngular, wordpress: FaWordpress };

const Download = ({ href, icon: Icon, title, sub, file }) => (
  <a
    href={href}
    download={file}
    className="flex items-center gap-4 rounded-xl border-2 border-indigo-200 bg-white p-4 transition hover:border-indigo-500 hover:shadow-md"
  >
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
      <Icon size={22} />
    </span>
    <span>
      <span className="block font-semibold text-slate-900">{title}</span>
      <span className="block text-sm text-slate-500">{sub}</span>
    </span>
  </a>
);

// Extra material under the React steps: what is inside the kit
const KitFiles = () => (
  <div className="mt-12">
    <H3>What's inside the kit (and how it works)</H3>
    <p className="mb-4 max-w-2xl text-slate-600">
      You don't need to read the code. But if you are curious — or adding BuildFree to a React site you already
      have — here is every file in one sentence. Click “Show the code” to see and copy it.
    </p>
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 text-sm">
      <p className="mb-3 font-semibold text-slate-900">How the pieces talk to each other</p>
      <div className="flex flex-wrap items-center gap-2">
        {[
          ["Your page (React components)", "bg-slate-100 text-slate-700"],
          ["→", "text-slate-300"],
          ["buildfree package (src/buildfree.js)", "bg-amber-100 text-amber-900"],
          ["→", "text-slate-300"],
          ["BuildFree", "bg-indigo-100 text-indigo-800"],
        ].map(([t, cls], i) => (
          <span key={i} className={`rounded-full px-3 py-1 font-medium ${cls}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
    <div className="space-y-3">
      {FILES.map((f) => (
        <div key={f.name} className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="font-mono text-sm font-semibold text-indigo-700">{f.name}</p>
          <p className="font-medium text-slate-900">{f.title}</p>
          <p className="text-sm text-slate-600">{f.plain}</p>
          <details className="mt-3">
            <summary className="cursor-pointer text-sm font-medium text-indigo-600">Show the code</summary>
            <div className="mt-3">
              <CodeBlock code={{ title: f.name, text: f.code }} />
            </div>
          </details>
        </div>
      ))}
    </div>
    <div className="mt-8">
      <H3>Your names are different? Change these</H3>
      <FieldTable head={["If…", "Change this"]} rows={CUSTOMISE} />
    </div>
  </div>
);

// Step 7: the buildfree npm package, explained from zero
export const SdkGuide = ({ step }) => (
  <section className="pb-12">
    <PartHeader id="sdk" part={`Phase 2 · Step ${step}`} title="Install the BuildFree package">
      {SDK.intro}
    </PartHeader>

    <a
      href={NPM_URL}
      target="_blank"
      rel="noreferrer"
      className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 font-mono text-sm text-slate-800 transition hover:border-slate-400"
    >
      npm install buildfree <FiExternalLink size={14} />
    </a>

    <H3>What you need first</H3>
    <KeyValue rows={SDK.needs} />

    <div className="mt-8">
      <SlugGuide />
    </div>

    <div className="mt-12">
      <H3>Try it in five minutes</H3>
      <BigSteps steps={SDK.steps} />
    </div>

    <div className="mt-12 space-y-4">
      <H3>The five things the package can do</H3>
      <FieldTable head={["Command", "What it does", "Use it for"]} rows={SDK.table} />
      <CodeBlock code={SDK.setup} />
    </div>

    <div className="mt-12">
      <H3>Every command: copy it, run it, see the result</H3>
      <p className="mb-8 max-w-2xl text-slate-600">
        Each one below is a complete file, like the products one above. Save it, run it with the command shown, and
        your terminal prints what you see in the “You will see” box. Lines marked <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px]">CHANGE ME</code> are
        the only ones you may need to edit. The output shown uses sample data; yours shows your own.
      </p>
      <div className="space-y-12">
        {SDK.methods.map((m) => (
          <div key={m.title}>
            {m.group && <p className="eyebrow mb-3">{m.group}</p>}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <p className="text-lg font-semibold text-slate-900">{m.title}</p>
              <p className="max-w-2xl text-slate-600">{m.plain}</p>
              {m.warn && <Note type="warn">{m.warn}</Note>}
              <p className="eyebrow">1 · Save this file</p>
              <CodeBlock code={{ title: m.file, text: m.code }} />
              <p className="eyebrow">2 · Run it</p>
              <Cmd>{`node --env-file=.env ${m.file}`}</Cmd>
              <p className="eyebrow">3 · Check the result</p>
              <Output text={m.output} />
              {m.note && <p className="text-sm text-slate-500">{m.note}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-12 space-y-3">
      <H3>Good to know</H3>
      {SDK.notes.map((n) => (
        <Note key={n} type="tip">
          {n}
        </Note>
      ))}
    </div>
  </section>
);

// Step 8: choose the kind of website, then follow its numbered steps
export const Platforms = ({ step }) => {
  const [id, setId] = useState("html");
  const platform = PLATFORMS.find((p) => p.id === id);

  return (
    <section className="pb-12">
      <PartHeader id="connect" part={`Phase 2 · Step ${step}`} title="Integrate BuildFree with your site">
        Your content is ready in BuildFree. Now connect it to your site. Pick the kind of site you have, copy the code,
        type your slugs and read the console. Each one has a short video.
      </PartHeader>

      <div className="mb-10 rounded-2xl bg-lilac p-6">
        <p className="eyebrow mb-2 !text-slate-700">{HOW_IT_FITS.title}</p>
        <p className="mb-4 max-w-2xl text-slate-700">{HOW_IT_FITS.intro}</p>
        <div className="mb-5 grid gap-3 md:grid-cols-3">
          {HOW_IT_FITS.moves.map(([label, code]) => (
            <div key={label} className="rounded-xl bg-white p-4">
              <p className="mb-2 text-sm font-semibold text-slate-900">{label}</p>
              <code className="block rounded-lg bg-zinc-950 px-3 py-2 text-[13px] text-emerald-300">{code}</code>
            </div>
          ))}
        </div>
        <KeyValue rows={HOW_IT_FITS.where} />
        <div className="mt-4">
          <Note type="warn">{HOW_IT_FITS.note}</Note>
        </div>
      </div>

      <div role="tablist" className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-5">
        {PLATFORMS.map((p) => {
          const Icon = ICONS[p.icon];
          const on = p.id === id;
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={on}
              type="button"
              onClick={() => setId(p.id)}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 p-4 text-center transition ${
                on ? "border-indigo-600 bg-indigo-50" : "border-slate-200 bg-white hover:border-indigo-300"
              }`}
            >
              <Icon size={28} className={on ? "text-indigo-600" : "text-slate-500"} />
              <span className="font-semibold text-slate-900">{p.label}</span>
            </button>
          );
        })}
      </div>

      <div id="connect-steps" className="scroll-mt-20" key={platform.id}>
        <div className="mb-6 rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-slate-700">{platform.who}</p>
          <p className="mt-1 text-sm font-medium text-indigo-600">{platform.level}</p>
        </div>

        <div className="mb-8 max-w-4xl">
          <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-slate-500">
            <FiPlayCircle /> Watch how it's done
          </p>
          <DemoVideo demo={DEMOS[platform.demo]} />
        </div>

        <BigSteps steps={platform.steps} />

        {platform.scenarios && (
          <div className="mt-14">
            <p className="eyebrow mb-3">More to copy and try</p>
            <h3 className="mb-2 text-xl font-semibold text-slate-900">Forms: get one, submit one, submit an image</h3>
            <p className="mb-6 max-w-2xl text-slate-600">
              Each one below replaces the code you pasted above. Copy it, paste it in {platform.scenarios[0].file}, run it
              the same way, and read the console. Keep your own key and project slug in the code. You need a form called{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px]">contact-form</code> (fields name, email, message) and, for the image,
              a form called <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px]">photo-form</code> (fields name and photo, where photo is an Image field).
            </p>
            <div className="space-y-6">
              {platform.scenarios.map((sc) => (
                <div key={sc.id} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <p className="text-lg font-semibold text-slate-900">{sc.title}</p>
                  <p className="max-w-2xl text-slate-600">{sc.plain}</p>
                  {sc.warn && <Note type="warn">{sc.warn}</Note>}
                  <p className="eyebrow">Replace the code in {sc.file} with this</p>
                  <CodeBlock code={{ title: sc.file, text: sc.code }} />
                  <p className="eyebrow">You will see in the console (example)</p>
                  <Output text={sc.output} title="Console" />
                  <p className="text-sm text-slate-500">
                    Click the arrow ▶ to open it. Your message text and ids will look a little different. If you see
                    a red error, read it.
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {platform.more && (
          <details className="mt-12 rounded-2xl border border-slate-200 bg-white p-5">
            <summary className="cursor-pointer font-semibold text-slate-900">{platform.more.title}</summary>
            <p className="mt-3 mb-6 max-w-2xl text-slate-600">{platform.more.intro}</p>
            {platform.showKit && (
              <div className="mb-8 max-w-md">
                <Download href={KIT_URL} file="buildfree-starter-kit.zip" icon={FiDownload} title="Download the starter kit" sub="buildfree-starter-kit.zip · 10 KB · a small, ready-to-run shop website" />
              </div>
            )}
            <div className="mb-8 max-w-4xl">
              <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-slate-500">
                <FiPlayCircle /> Watch the fuller version
              </p>
              <DemoVideo demo={DEMOS[platform.more.video]} />
            </div>
            <BigSteps steps={platform.more.steps} />
            {platform.showKit && <KitFiles />}
          </details>
        )}
      </div>

      <details className="mt-12 rounded-2xl border border-slate-200 bg-white p-5">
        <summary className="cursor-pointer font-semibold text-slate-900">{ADVANCED.title}</summary>
        <p className="mt-3 mb-6 max-w-2xl text-slate-600">{ADVANCED.intro}</p>
        <BigSteps steps={ADVANCED.steps} />
      </details>

      <div className="mt-10">
        <Note type="tip">
          Using something else, or don't want to write code? An AI tool can do these steps for you — see “Let an AI
          tool build it” below.
        </Note>
      </div>
    </section>
  );
};

// Phase 4: let an AI tool do the work
export const UseAi = () => (
  <section className="pb-12">
    <PartHeader id="ai" part="Phase 4" title="Or let an AI tool build it for you">
      AI tools can write the website code for you. You tell them what you want in plain words; they do the
      technical part. Here's how to do it safely, with ready-made prompts to copy.
    </PartHeader>

    <H3>Which AI tool?</H3>
    <FieldTable head={["Kind", "Examples", "Good for"]} rows={AI_TOOLS} />

    <div id="ai-steps" className="mt-10 scroll-mt-20">
      <H3>How to do it, step by step</H3>
      <div className="mb-8 max-w-md">
        <Download href={AI_FILE_URL} file="BUILDFREE.md" icon={FiFileText} title="Download the AI instructions file" sub="BUILDFREE.md · teaches any AI tool how BuildFree works" />
      </div>
      <BigSteps steps={AI_STEPS} />
    </div>

    <div id="ai-prompts" className="mt-12 scroll-mt-20">
      <H3>Ready-made prompts — copy, fill in the [brackets], paste</H3>
      <div className="grid gap-5 xl:grid-cols-2">
        {PROMPTS.map((p) => (
          <div key={p.title}>
            <p className="mb-2 text-sm">
              <span className="font-semibold text-slate-900">{p.title}</span>
              <span className="text-slate-500"> · {p.when}</span>
            </p>
            <CodeBlock wrap code={{ title: "Prompt", text: p.text }} />
          </div>
        ))}
      </div>
    </div>

    <div className="mt-12 grid gap-4 md:grid-cols-2">
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5">
        <p className="mb-2 flex items-center gap-2 font-semibold text-emerald-900">
          <FiCheckCircle /> Do
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-emerald-900">
          {AI_RULES.do.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-red-200 bg-red-50 p-5">
        <p className="mb-2 flex items-center gap-2 font-semibold text-red-900">
          <FiAlertTriangle /> Don't
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-red-900">
          {AI_RULES.dont.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

import { useState } from "react";
import { FiPlayCircle } from "react-icons/fi";
import DemoVideo from "./DemoVideo";
import { H3, Note, FieldTable, BigSteps, PartHeader } from "./Blocks";
import { DEMOS } from "../content/demos";
import { FLOW, FORM_STEPS, FORM_FIELDS, PAY_PLATFORMS, SENT } from "../content/payments";

const Video = ({ demo, label }) => (
  <div className="max-w-4xl">
    <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-slate-500">
      <FiPlayCircle /> {label}
    </p>
    <DemoVideo demo={demo} />
  </div>
);

// Adding payments to the website: form -> submit -> createOrder -> Razorpay
const PaymentGuide = ({ step, connectStep }) => {
  const [id, setId] = useState("html");
  const platform = PAY_PLATFORMS.find((p) => p.id === id);

  return (
    <section className="pb-12">
      <PartHeader id="payment-data" part={`Phase 2 · Step ${step}`} title="Take payments on your website">
        Four moves: make a form, send it, create the payment, open Razorpay. One file does all of it, and the console
        shows you each step.
      </PartHeader>

      <Note type="warn">
        First connect Razorpay (step {connectStep}). Its status must say “Connected”, or the payment cannot be created.
      </Note>

      <div className="mt-10">
        <H3>The flow at a glance</H3>
        <ol className="grid gap-3 sm:grid-cols-2">
          {FLOW.map((f, i) => (
            <li key={f.title} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                {f.title}
              </p>
              <p className="text-sm text-slate-600">
                <span className="text-slate-400">You send: </span>
                {f.send}
              </p>
              <p className="text-sm text-slate-600">
                <span className="text-slate-400">You get: </span>
                {f.get}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-12 space-y-5">
        <H3>1. Create your contact form in BuildFree</H3>
        <ol className="max-w-2xl space-y-3">
          {FORM_STEPS.map((text, i) => (
            <li key={text} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
                {i + 1}
              </span>
              <span className="text-slate-700">{text}</span>
            </li>
          ))}
        </ol>
        <FieldTable head={["Field key", "Label", "Type"]} rows={FORM_FIELDS} />
        <Video demo={DEMOS.form} label="Watch a form being created" />
      </div>

      <div className="mt-12">
        <H3>2. Copy, paste and run the payment code</H3>
        <div role="tablist" aria-label="Kind of website" className="mb-6 flex gap-2 border-b border-slate-200">
          {PAY_PLATFORMS.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={p.id === id}
              type="button"
              onClick={() => setId(p.id)}
              className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium transition ${
                p.id === id ? "border-indigo-500 text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div key={platform.id}>
          <BigSteps steps={platform.steps} />
        </div>
      </div>

      <div className="mt-12">
        <Video demo={DEMOS.payFlow} label="Watch the whole payment, start to finish" />
      </div>

      <div className="mt-12 space-y-8">
        <H3>What is sent at each step</H3>
        {SENT.map((s) => (
          <div key={s.title}>
            <p className="mb-2 font-semibold text-slate-900">{s.title}</p>
            <FieldTable head={["Send", "What it is", "Example"]} rows={s.rows} />
            <p className="mt-2 text-sm text-slate-500">{s.get}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Note type="warn">
          This code runs in the browser, so the page decides the amount and a clever visitor could change it. Use
          Razorpay test keys while you try it. Before taking real money, ask a developer to create the payment on a server.
        </Note>
      </div>
    </section>
  );
};

export default PaymentGuide;

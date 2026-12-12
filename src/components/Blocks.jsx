import { useState } from "react";
import { FiAlertTriangle, FiInfo, FiCopy, FiCheck } from "react-icons/fi";

// Small building blocks shared by every part of the guide.

const useCopy = (text) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return [copied, copy];
};

export const H3 = ({ children }) => <h3 className="mb-3 text-lg font-semibold text-slate-900">{children}</h3>;

export const Note = ({ type, children }) => {
  const styles = {
    tip: ["bg-sky-50 text-sky-800 border-sky-200", FiInfo, "Tip"],
    warn: ["bg-amber-50 text-amber-800 border-amber-200", FiAlertTriangle, "Good to know"],
  };
  const [cls, Icon, label] = styles[type];
  return (
    <div className={`flex gap-3 rounded-lg border p-3 text-sm ${cls}`}>
      <Icon className="mt-0.5 shrink-0" size={16} />
      <p>
        <strong>{label}: </strong>
        {children}
      </p>
    </div>
  );
};

// A code or prompt box with a Copy button. `wrap` keeps long lines on screen (for prompts).
export const CodeBlock = ({ code, wrap }) => {
  const [copied, copy] = useCopy(code.text);
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <div className="flex items-center justify-between gap-3 bg-slate-100 px-3 py-2 text-xs text-slate-600">
        <span className="font-medium">{code.title}</span>
        <button type="button" onClick={copy} className="flex shrink-0 items-center gap-1 font-medium hover:text-slate-900">
          {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        className={`bg-zinc-950 p-4 text-[13px] leading-relaxed text-zinc-100 ${
          wrap ? "whitespace-pre-wrap" : "overflow-x-auto"
        }`}
      >
        <code>{code.text}</code>
      </pre>
    </div>
  );
};

// One terminal command, ready to copy
export const Cmd = ({ children }) => {
  const [copied, copy] = useCopy(children);
  return (
    <div className="flex items-center gap-3 rounded-lg bg-zinc-950 px-4 py-2.5 font-mono text-sm text-emerald-300">
      <span className="select-none text-zinc-500">&gt;</span>
      <span className="flex-1 overflow-x-auto whitespace-nowrap">{children}</span>
      <button type="button" onClick={copy} className="flex shrink-0 items-center gap-1 font-sans text-xs text-zinc-400 hover:text-zinc-50">
        {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
};

// What the terminal prints. Shown under a command so people know what to expect.
export const Output = ({ text, title = "You will see (example)" }) => (
  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
    <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2 text-xs text-slate-600">
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      {title}
    </div>
    <pre className="max-h-80 overflow-auto p-4 text-[13px] leading-relaxed text-slate-800">
      <code>{text}</code>
    </pre>
  </div>
);

export const KeyValue = ({ rows }) => (
  <dl className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white text-sm">
    {rows.map(([k, v]) => (
      <div key={k} className="flex flex-col gap-0.5 px-4 py-2 sm:flex-row sm:gap-4">
        <dt className="font-mono text-indigo-700 sm:w-48 sm:shrink-0">{k}</dt>
        <dd className="text-slate-700">{v}</dd>
      </div>
    ))}
  </dl>
);

export const FieldTable = ({ head, rows }) => (
  <div className="overflow-x-auto rounded-lg border border-slate-200">
    <table className="w-full text-left text-sm">
      <thead className="bg-slate-50 text-slate-500">
        <tr>
          {head.map((h) => (
            <th key={h} className="px-4 py-2 font-medium">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 bg-white">
        {rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) => (
              <td key={i} className={`px-4 py-2 align-top ${i === 0 ? "font-mono text-indigo-700" : "text-slate-600"}`}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// Numbered steps. Each step: { title, text, cmd?, check?, warn?, file? }
export const BigSteps = ({ steps }) => (
  <ol className="space-y-6">
    {steps.map((step, i) => (
      <li key={step.title} className="flex gap-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
          {i + 1}
        </span>
        <div className="min-w-0 flex-1 space-y-3">
          <p className="pt-1 font-semibold text-slate-900">{step.title}</p>
          <p className="text-slate-600">{step.text}</p>
          {step.file && <CodeBlock code={{ title: step.file.name, text: step.file.code }} />}
          {step.cmd && <Cmd>{step.cmd}</Cmd>}
          {step.output && <Output text={step.output} />}
          {step.check && (
            <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              <strong>✓ Check: </strong>
              {step.check}
            </p>
          )}
          {step.warn && <Note type="warn">{step.warn}</Note>}
        </div>
      </li>
    ))}
  </ol>
);

export const PartHeader = ({ id, part, title, children }) => (
  <div id={id} className="scroll-mt-20 pt-6">
    <p className="eyebrow mb-3">{part}</p>
    <h2 className="mb-4 text-slate-900">{title}</h2>
    <p className="mb-8 max-w-2xl text-lg text-slate-600">{children}</p>
  </div>
);

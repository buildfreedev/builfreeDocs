import { FiLock, FiHome, FiFileText, FiPlus, FiPackage, FiUsers } from "react-icons/fi";

// Look-alike screens for the "put it on your website" videos:
// a text editor, a terminal, a browser and a WordPress admin.

export const Terminal = ({ lines, folder = "my-shop" }) => (
  <div className="flex h-full flex-col bg-zinc-950 p-5 font-mono text-[12px] text-zinc-200">
    <p className="mb-3 text-[11px] text-zinc-500">Terminal · {folder}</p>
    {lines.map(([kind, text], i) => (
      <p
        key={i}
        data-target={kind === "cmd" ? "term-cmd" : undefined}
        className={`mb-1 ${kind === "cmd" ? "text-emerald-300" : kind === "ok" ? "text-sky-300" : "text-zinc-400"}`}
        style={{ animation: `fade .4s ease ${i * 0.35}s both` }}
      >
        {kind === "cmd" && <span className="mr-2 text-zinc-500">&gt;</span>}
        {text}
      </p>
    ))}
  </div>
);

// lines: array of strings. mark: line numbers (1-based) to highlight.
export const Editor = ({ file, lines, mark = [], empty }) => (
  <div className="flex h-full flex-col bg-zinc-900 text-[12px] text-zinc-200">
    <div className="flex bg-zinc-800 text-[11px]">
      <span data-target="ed-file" className="border-t-2 border-indigo-400 bg-zinc-900 px-4 py-2 font-mono">
        {file}
      </span>
    </div>
    {empty ? (
      <p className="p-5 font-mono text-zinc-500">Empty file — paste the code here</p>
    ) : (
      <div className="flex-1 overflow-hidden py-3 font-mono">
        {lines.map((line, i) => {
          const marked = mark.includes(i + 1);
          return (
            <div
              key={i}
              data-target={marked && i + 1 === mark[0] ? "ed-mark" : undefined}
              className={`flex ${marked ? "bg-amber-400/20" : ""}`}
              style={{ animation: `fade .3s ease ${i * 0.08}s both` }}
            >
              <span className="w-10 shrink-0 select-none pr-3 text-right text-zinc-600">{i + 1}</span>
              <span className={`whitespace-pre ${marked ? "text-[#fde68a]" : ""}`}>{line}</span>
              {marked && <span className="ml-3 rounded bg-amber-400 px-1.5 text-[10px] font-bold text-zinc-900">← change this</span>}
            </div>
          );
        })}
      </div>
    )}
  </div>
);

export const Cards = ({ loading }) => (
  <div className="grid grid-cols-3 gap-3">
    {[
      ["🎂", "Chocolate Truffle Cake", "₹450"],
      ["🍪", "Butter Cookies (box)", "₹180"],
      ["🧁", "Red Velvet Cupcakes", "₹90"],
    ].map(([emoji, name, price], i) => (
      <div key={name} className="rounded-lg border border-slate-200 p-3" style={{ animation: `fade .5s ease ${i * 0.25}s both` }}>
        {loading ? (
          <div className="h-16 animate-pulse rounded bg-slate-100" />
        ) : (
          <div className="flex h-16 items-center justify-center rounded bg-amber-50 text-3xl">{emoji}</div>
        )}
        <p className="mt-2 font-semibold text-slate-900">{loading ? "…" : name}</p>
        <p className="text-slate-500">{loading ? "" : price}</p>
      </div>
    ))}
  </div>
);

export const BrowserWin = ({ url, loading, title = "My Shop", withForm = true }) => (
  <div className="light-scope flex h-full flex-col bg-slate-200">
    <div className="flex items-center gap-2 bg-slate-300 px-3 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
      <span data-target="browser-url" className="ml-3 flex flex-1 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] text-slate-600">
        <FiLock size={10} /> {url}
      </span>
    </div>
    <div className="flex-1 overflow-hidden bg-white p-6 text-[12px] text-slate-700">
      <h3 className="mb-3 text-xl font-bold text-slate-900">{title}</h3>
      <Cards loading={loading} />
      {withForm && (
        <div className="mt-4 max-w-xs">
          <p className="mb-1 font-semibold text-slate-900">Contact us</p>
          <div className="mb-1 rounded border border-slate-200 px-2 py-1 text-slate-400">Your name</div>
          <div className="rounded border border-slate-200 px-2 py-1 text-slate-400">Message</div>
        </div>
      )}
    </div>
  </div>
);

// A browser with the developer console open at the bottom, showing what the page printed.
// lines: [text, indent] — indent 0 is a printed line, 1+ is what you see after clicking the arrow.
export const ConsoleBrowser = ({ url, lines, title = "", pageText = "Open the console (press F12) to see your products." }) => (
  <div className="light-scope flex h-full flex-col bg-slate-200">
    <div className="flex items-center gap-2 bg-slate-300 px-3 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
      <span data-target="browser-url" className="ml-3 flex flex-1 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] text-slate-600">
        <FiLock size={10} /> {url}
      </span>
    </div>
    <div className="flex-1 bg-white p-6 text-[12px] text-slate-700">
      {title && <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>}
      <p>{pageText}</p>
    </div>
    <div data-target="devtools" className="h-48 border-t-2 border-slate-300 bg-white font-mono text-[11px] text-slate-800">
      <div className="flex gap-4 border-b border-slate-200 bg-slate-100 px-3 py-1 font-sans text-[11px] text-slate-500">
        <span>Elements</span>
        <span className="border-b-2 border-sky-500 font-semibold text-slate-900">Console</span>
        <span>Network</span>
      </div>
      <div className="space-y-0.5 p-2">
        {lines.map(([text, indent], i) => (
          <p key={i} className="whitespace-pre" style={{ paddingLeft: indent * 14, animation: `fade .4s ease ${i * 0.3}s both` }}>
            {indent === 0 && /^\{/.test(text) ? "▶ " : ""}
            {text}
          </p>
        ))}
      </div>
    </div>
  </div>
);

const WP_MENU = [
  ["Dashboard", FiHome],
  ["Pages", FiFileText],
  ["Plugins", FiPackage],
  ["Snippets", FiPlus],
  ["Users", FiUsers],
];

export const WpAdmin = ({ active, title, children }) => (
  <div className="light-scope flex h-full bg-slate-100 text-[12px] text-slate-700">
    <aside className="w-36 shrink-0 bg-slate-800 p-2 text-slate-300">
      <p className="mb-3 px-2 pt-1 text-[11px] font-bold text-white">WordPress</p>
      {WP_MENU.map(([label, Icon]) => (
        <div
          key={label}
          data-target={`wp-${label}`}
          className={`mb-0.5 flex items-center gap-2 rounded px-2 py-1.5 ${active === label ? "bg-sky-600 font-medium text-white" : ""}`}
        >
          <Icon size={12} /> {label}
        </div>
      ))}
    </aside>
    <main className="flex-1 p-5">
      <h3 className="mb-3 text-base font-semibold text-slate-900">{title}</h3>
      {children}
    </main>
  </div>
);

export const WpBox = ({ id, children, tall }) => (
  <div data-target={id} className={`rounded border border-slate-300 bg-white p-3 font-mono ${tall ? "h-48" : ""}`}>
    {children}
  </div>
);

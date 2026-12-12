import { useEffect, useState } from "react";
import {
  FiBox,
  FiGrid,
  FiFolder,
  FiUsers,
  FiCreditCard,
  FiSettings,
  FiUser,
  FiCheck,
  FiCopy,
} from "react-icons/fi";

// Small look-alike pieces of the BuildFree screens, used only inside the demo
// videos. Anything the cursor should point at gets a `data-target` id.

// Types `text` out letter by letter, starting after `delay` ms.
export const Typed = ({ text, delay = 800, speed = 55 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let timer;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(timer);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, delay, speed]);

  return (
    <>
      {text.slice(0, count)}
      {count < text.length && (
        <span className="ml-px inline-block h-3 w-px animate-pulse bg-slate-700 align-middle" />
      )}
    </>
  );
};

const MENUS = {
  admin: [
    { label: "Dashboard", icon: FiGrid },
    { label: "Projects", icon: FiFolder },
    { label: "Team", icon: FiUsers },
    { label: "Billing", icon: FiCreditCard },
    { label: "Settings", icon: FiSettings },
  ],
  user: [
    { label: "My Projects", icon: FiFolder },
    { label: "Profile", icon: FiUser },
  ],
};

// The app frame: left menu plus a content area.
export const Window = ({ active, portal = "admin", children }) => (
  <div className="flex h-full w-full overflow-hidden bg-white text-[12px] text-slate-700">
    <aside className="w-40 shrink-0 border-r border-slate-200 bg-slate-50 p-3">
      <Logo />
      <p className="mt-4 mb-1 px-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
        {portal === "admin" ? "Admin" : "User"}
      </p>
      {MENUS[portal].map(({ label, icon: Icon }) => (
        <div
          key={label}
          data-target={`menu-${label}`}
          className={`mb-0.5 flex items-center gap-2 rounded-md px-2 py-1.5 ${
            active === label
              ? "bg-indigo-50 font-medium text-indigo-700"
              : "text-slate-600"
          }`}
        >
          <Icon size={13} /> {label}
        </div>
      ))}
    </aside>
    <main className="relative flex-1 overflow-hidden p-5">{children}</main>
  </div>
);

export const Logo = () => (
  <div className="flex items-center gap-2 px-1">
    <span className="rounded-md bg-indigo-600 p-1 text-white">
      <FiBox size={12} />
    </span>
    <span className="font-semibold text-slate-900">BuildFree</span>
  </div>
);

export const Title = ({ children, sub, right }) => (
  <div className="mb-4 flex items-start justify-between gap-3">
    <div>
      <h3 className="text-base font-semibold text-slate-900">{children}</h3>
      {sub && <p className="text-[11px] text-slate-500">{sub}</p>}
    </div>
    {right}
  </div>
);

const PROJECT_TABS = [
  "API Keys",
  "Collections",
  "Media",
  "Forms",
  "Analytics",
  "API",
  "Payments",
  "Orders",
];

export const ProjectTabs = ({ active }) => (
  <div className="mb-4">
    <p className="text-[11px] text-slate-400">Projects / Sweet Crumbs Website</p>
    <h3 className="mb-2 text-base font-semibold text-slate-900">
      Sweet Crumbs Website
    </h3>
    <div className="flex gap-1 border-b border-slate-200">
      {PROJECT_TABS.map((tab) => (
        <span
          key={tab}
          data-target={`tab-${tab}`}
          className={`-mb-px border-b-2 px-2 py-1.5 text-[11px] ${
            active === tab
              ? "border-indigo-600 font-medium text-indigo-700"
              : "border-transparent text-slate-500"
          }`}
        >
          {tab}
        </span>
      ))}
    </div>
  </div>
);

export const Btn = ({ id, children, primary = true, small }) => (
  <span
    data-target={id}
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md font-medium ${
      small ? "px-2 py-1 text-[11px]" : "px-3 py-1.5"
    } ${
      primary
        ? "bg-indigo-600 text-white"
        : "border border-slate-200 bg-white text-slate-600"
    }`}
  >
    {children}
  </span>
);

// A text box. `typing` animates the value in; otherwise it is shown as-is.
export const Input = ({ id, label, value = "", typing, placeholder, delay, mask }) => (
  <div className="mb-2.5">
    {label && (
      <p className="mb-1 text-[11px] font-medium text-slate-600">{label}</p>
    )}
    <div
      data-target={id}
      className={`min-h-7 rounded-md border px-2.5 py-1.5 ${
        typing ? "border-indigo-500 ring-2 ring-indigo-100" : "border-slate-200"
      }`}
    >
      {typing ? (
        <Typed text={mask ? "•".repeat(value.length) : value} delay={delay} />
      ) : value ? (
        mask ? "•".repeat(value.length) : value
      ) : (
        <span className="text-slate-400">{placeholder}</span>
      )}
    </div>
  </div>
);

export const Select = ({ id, value }) => (
  <span
    data-target={id}
    className="inline-flex items-center justify-between gap-2 rounded-md border border-slate-200 px-2 py-1"
  >
    {value} <span className="text-slate-400">▾</span>
  </span>
);

export const Check = ({ on, label, id }) => (
  <span data-target={id} className="inline-flex items-center gap-1.5">
    <span
      className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${
        on ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-300"
      }`}
    >
      {on && <FiCheck size={10} />}
    </span>
    {label}
  </span>
);

// Pop-up dialog drawn over the page. Fades only (no movement) so the cursor
// can find its buttons straight away.
export const Modal = ({ title, children, width = "w-96" }) => (
  <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 animate-[fade_.3s_ease]">
    <div className={`${width} rounded-lg bg-white p-4 shadow-xl`}>
      <h4 className="mb-3 text-sm font-semibold text-slate-900">{title}</h4>
      {children}
    </div>
  </div>
);

export const Badge = ({ children, tone = "green" }) => {
  const tones = {
    green: "bg-emerald-50 text-emerald-700",
    gray: "bg-slate-100 text-slate-600",
    amber: "bg-amber-50 text-amber-700",
  };
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
};

export const Toast = ({ children }) => (
  <div className="absolute right-4 bottom-4 z-20 flex items-center gap-2 rounded-md bg-emerald-600 px-3 py-2 text-white shadow-lg animate-[fade_.3s_ease]">
    <FiCheck size={13} /> {children}
  </div>
);

export const Table = ({ cols, rows, highlight }) => (
  <div className="overflow-hidden rounded-md border border-slate-200">
    <div
      className="grid bg-slate-50 px-3 py-1.5 text-[10px] font-semibold uppercase text-slate-500"
      style={{ gridTemplateColumns: `repeat(${cols.length}, 1fr)` }}
    >
      {cols.map((c) => (
        <span key={c}>{c}</span>
      ))}
    </div>
    {rows.map((row, i) => (
      <div
        key={i}
        className={`grid border-t border-slate-100 px-3 py-1.5 ${
          highlight === i ? "bg-emerald-50 animate-[fade_.5s_ease]" : ""
        }`}
        style={{ gridTemplateColumns: `repeat(${cols.length}, 1fr)` }}
      >
        {row.map((cell, j) => (
          <span key={j} className="truncate">
            {cell}
          </span>
        ))}
      </div>
    ))}
  </div>
);

export const CopyBox = ({ id, text, copied }) => (
  <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 p-2 font-mono text-[10px]">
    <span className="flex-1 truncate">{text}</span>
    <span
      data-target={id}
      className="flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 font-sans text-[11px]"
    >
      {copied ? <FiCheck size={11} className="text-emerald-600" /> : <FiCopy size={11} />}
      {copied ? "Copied" : "Copy"}
    </span>
  </div>
);

export const Card = ({ children, className = "" }) => (
  <div className={`rounded-lg border border-slate-200 p-3 ${className}`}>{children}</div>
);

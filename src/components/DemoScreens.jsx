import { FiPlus, FiKey, FiFileText, FiDatabase, FiSend } from "react-icons/fi";
import {
  Window,
  Logo,
  Title,
  ProjectTabs,
  Btn,
  Input,
  Select,
  Check,
  Modal,
  Badge,
  Table,
  CopyBox,
  Card,
  Typed,
} from "./MockUI";

// The look-alike BuildFree screens the demo videos are built from.
// Scenes using them live in src/content/demos.jsx.

export const AuthCard = ({ title, sub, children }) => (
  <div className="flex h-full items-center justify-center bg-slate-50 text-[12px] text-slate-700">
    <div className="w-80">
      <div className="mb-3 flex justify-center">
        <Logo />
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="mb-3 text-[11px] text-slate-500">{sub}</p>
        {children}
      </div>
    </div>
  </div>
);

export const RegisterForm = ({ step }) => {
  const values = [
    ["Full Name", "Priya Sharma"],
    ["Email", "priya@sweetcrumbs.in"],
    ["Company Name", "Sweet Crumbs Bakery"],
    ["Password", "Bakery@2026", true],
  ];
  return (
    <AuthCard title="Create your account" sub="Register as an admin and set up your company workspace.">
      {values.map(([label, value, mask], i) => (
        <Input
          key={label}
          id={`reg-${i}`}
          label={label}
          value={i < step ? value : ""}
          typing={i === step - 1}
          delay={500}
          mask={mask}
          placeholder={label}
        />
      ))}
      <div data-target="reg-submit" className="mt-1 rounded-md bg-indigo-600 py-2 text-center font-medium text-white">
        Create Account
      </div>
    </AuthCard>
  );
};

export const Otp = ({ typing }) => (
  <AuthCard title="Verify your email" sub="Enter the 6-digit code we sent to priya@sweetcrumbs.in">
    <div data-target="otp" className="mb-3 flex justify-between">
      {"482915".split("").map((d, i) => (
        <span key={i} className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-sm font-semibold">
          {typing ? <Typed text={d} delay={500 + i * 180} /> : ""}
        </span>
      ))}
    </div>
    <div data-target="otp-submit" className="rounded-md bg-indigo-600 py-2 text-center font-medium text-white">
      Verify
    </div>
  </AuthCard>
);

export const Dashboard = () => (
  <Window active="Dashboard">
    <Title sub="Your plan and usage">Welcome, Priya 👋</Title>
    <div className="mb-4 grid grid-cols-3 gap-3">
      {[
        ["Projects", "0 / 1"],
        ["Collections", "0 / 5"],
        ["Active keys", "0 / 2"],
      ].map(([k, v]) => (
        <Card key={k}>
          <p className="text-[11px] text-slate-500">{k}</p>
          <p className="text-lg font-semibold text-slate-900">{v}</p>
        </Card>
      ))}
    </div>
    <p className="mb-2 font-medium">Quick actions</p>
    <div className="flex gap-2">
      <Btn id="create-project-quick">Create a project</Btn>
      <Btn primary={false}>Invite your team</Btn>
      <Btn primary={false}>Upgrade plan</Btn>
    </div>
  </Window>
);

export const ProjectsPage = ({ withProject, children }) => (
  <Window active="Projects">
    <Title
      sub={withProject ? "1 project" : "No projects yet"}
      right={
        <Btn id="new-project">
          <FiPlus size={12} /> New project
        </Btn>
      }
    >
      Projects
    </Title>
    {withProject ? (
      <Card className="w-64 animate-[fade_.5s_ease]" >
        <p data-target="project-card" className="font-semibold text-slate-900">Sweet Crumbs Website</p>
        <p className="text-[11px] text-slate-500">Cakes and cookies for our online shop</p>
      </Card>
    ) : (
      <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 text-slate-500">
        <p className="font-medium text-slate-700">No projects yet</p>
        <p className="text-[11px]">Create your first project to get started</p>
      </div>
    )}
    {children}
  </Window>
);

const PRODUCT_FIELDS = [
  ["name", "Text", true],
  ["price", "Number", true],
  ["photo", "Image", false],
  ["in_stock", "Boolean", false],
];

export const CollectionsList = ({ children, created }) => (
  <Window active="Projects">
    <ProjectTabs active="Collections" />
    <div className="mb-3 flex justify-between">
      <p className="font-medium">Collections</p>
      <Btn id="new-collection" small>
        <FiPlus size={11} /> New collection
      </Btn>
    </div>
    {created ? (
      <Card className="flex w-72 items-center justify-between animate-[fade_.5s_ease]">
        <span data-target="collection-card" className="flex items-center gap-2 font-medium">
          <FiDatabase size={13} /> Products
        </span>
        <Badge tone="gray">DRAFT</Badge>
      </Card>
    ) : (
      <p className="text-slate-400">No collections yet.</p>
    )}
    {children}
  </Window>
);

export const CollectionModal = ({ name, rows, typingRow }) => (
  <Modal title="New collection" width="w-[430px]">
    <Input id="col-name" label="Collection name" value="Products" typing={name} />
    <p className="mt-2 mb-1.5 text-[11px] font-semibold text-slate-900">Fields</p>
    {PRODUCT_FIELDS.slice(0, rows).map(([key, type, req], i) => (
      <div key={key} className="mb-1.5 flex items-center gap-2">
        <div className="flex-1 rounded-md border border-slate-200 px-2 py-1 font-mono">
          {i === typingRow ? <Typed text={key} delay={400} /> : key}
        </div>
        <Select value={type} />
        <Check on={req} label="Required" />
      </div>
    ))}
    <div className="mt-2 flex justify-between">
      <Btn id="add-field" primary={false} small>
        <FiPlus size={11} /> Add field
      </Btn>
      <Btn id="col-create" small>
        Create collection
      </Btn>
    </div>
  </Modal>
);

const ENTRIES = [
  ["Chocolate Truffle Cake", "450", "Yes"],
  ["Butter Cookies (box)", "180", "Yes"],
];

export const CollectionPage = ({ published, entries = 0, highlight, children }) => (
  <Window active="Projects">
    <p className="text-[11px] text-slate-400">Sweet Crumbs Website / Collections</p>
    <Title
      right={
        <Btn id="publish" primary={!published}>
          {published ? "Unpublish" : "Publish"}
        </Btn>
      }
    >
      <span className="flex items-center gap-2">
        Products <Badge tone={published ? "green" : "gray"}>{published ? "PUBLISHED" : "DRAFT"}</Badge>
      </span>
    </Title>
    {!published && (
      <div className="mb-3 rounded-md bg-amber-50 p-2 text-[11px] text-amber-700">
        This collection is a draft. Publish it before entries are served.
      </div>
    )}
    <div className="mb-2 flex items-center justify-between">
      <p className="font-medium">Entries</p>
      <Btn id="new-entry" small>
        <FiPlus size={11} /> New entry
      </Btn>
    </div>
    {entries ? (
      <Table cols={["name", "price", "in_stock"]} rows={ENTRIES.slice(0, entries)} highlight={highlight} />
    ) : (
      <p className="text-slate-400">No entries yet</p>
    )}
    {children}
  </Window>
);

export const EntryModal = ({ step }) => {
  const vals = ["Chocolate Truffle Cake", "450"];
  return (
    <Modal title="New entry">
      {["name *", "price *"].map((label, i) => (
        <Input key={label} id={`entry-${i}`} label={label} value={i < step ? vals[i] : ""} typing={i === step - 1} delay={500} />
      ))}
      <p className="mb-1 text-[11px] font-medium text-slate-600">photo</p>
      <div data-target="entry-photo" className="mb-2.5 rounded-md border border-dashed border-slate-300 p-2 text-center text-slate-500">
        {step >= 3 ? "🎂 truffle-cake.jpg" : "Choose an image"}
      </div>
      <Check id="entry-stock" on={step >= 4} label="in_stock" />
      <div className="mt-3 flex justify-end">
        <Btn id="entry-save" small>
          Save entry
        </Btn>
      </div>
    </Modal>
  );
};

export const KeysPage = ({ hasKey, children }) => (
  <Window active="Projects">
    <ProjectTabs active="API Keys" />
    <div className="mb-3 flex justify-between">
      <p className="font-medium">API keys</p>
      <Btn id="new-key" small>
        <FiKey size={11} /> New API key
      </Btn>
    </div>
    {hasKey ? (
      <Table cols={["Name", "Key", "Status"]} rows={[["Website key", "bf_live_••••••a91c", "Active"]]} highlight={0} />
    ) : (
      <p className="text-slate-400">No API keys yet</p>
    )}
    {children}
  </Window>
);

const API_KEY = "bf_live_7Gk2Qp9xR4mZ1vW8sT3a91c";

export const ApiTester = ({ keyTyped, sent }) => (
  <Window active="Projects">
    <ProjectTabs active="API" />
    <div className="grid grid-cols-2 gap-4">
      <div>
        <p className="mb-1 text-[11px] font-medium text-slate-600">Endpoint</p>
        <div data-target="endpoint" className="mb-2.5 flex items-center gap-2 rounded-md border border-slate-200 px-2 py-1.5">
          <Badge>GET</Badge> Collection · products
        </div>
        <Input id="api-key" label="API key (x-api-key)" value={keyTyped ? API_KEY : ""} typing={keyTyped === "typing"} delay={400} speed={25} placeholder="Paste an API key first" />
        <Btn id="send">
          <FiSend size={12} /> Send request
        </Btn>
      </div>
      <div>
        <p className="mb-1 text-[11px] font-medium text-slate-600">Response</p>
        <pre className="h-56 overflow-hidden rounded-md bg-zinc-950 p-2 text-[10px] leading-relaxed text-emerald-300">
          {sent
            ? `200 OK
{
  "success": true,
  "data": [
    {
      "recordId": "6650f1…",
      "data": {
        "name": "Chocolate Truffle Cake",
        "price": 450,
        "in_stock": true
      },
      "media": [
        { "url": "…/truffle-cake.jpg" }
      ]
    },
    { "recordId": "6650f7…", … }
  ]
}`
            : "Send a request to see the response."}
        </pre>
      </div>
    </div>
  </Window>
);

export const BakerySite = () => (
  <div className="light-scope h-full bg-amber-50 p-6 text-[12px]">
    <div className="mb-5 flex items-center justify-between">
      <p className="text-lg font-bold text-amber-900">🧁 Sweet Crumbs</p>
      <p className="text-amber-800">Home · Shop · Contact</p>
    </div>
    <p className="mb-3 text-[11px] text-amber-700">www.sweetcrumbs.in/shop — products loaded live from BuildFree</p>
    <div className="grid grid-cols-2 gap-4">
      {[
        ["🎂", "Chocolate Truffle Cake", "₹450"],
        ["🍪", "Butter Cookies (box)", "₹180"],
      ].map(([emoji, name, price], i) => (
        <div key={name} className="rounded-lg bg-white p-4 shadow-sm" style={{ animation: `fade .5s ease ${i * 0.3}s both` }}>
          <div className="mb-2 flex h-24 items-center justify-center rounded bg-amber-100 text-4xl">{emoji}</div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-amber-700">{price} · In stock</p>
        </div>
      ))}
    </div>
  </div>
);

export const FormsPage = ({ created, published, children }) => (
  <Window active="Projects">
    <ProjectTabs active="Forms" />
    <div className="mb-3 flex justify-between">
      <p className="font-medium">Forms</p>
      <Btn id="new-form" small>
        <FiPlus size={11} /> New form
      </Btn>
    </div>
    {created ? (
      <Card className="flex w-80 items-center justify-between animate-[fade_.5s_ease]">
        <span data-target="form-card" className="flex items-center gap-2 font-medium">
          <FiFileText size={13} /> Contact Form
        </span>
        <Badge tone={published ? "green" : "gray"}>{published ? "PUBLISHED" : "DRAFT"}</Badge>
      </Card>
    ) : (
      <p className="text-slate-400">No forms yet</p>
    )}
    {children}
  </Window>
);

const FORM_FIELDS = [
  ["name", "Your name", "Text"],
  ["email", "Email address", "Email"],
  ["occasion", "Occasion", "Select"],
  ["message", "Message", "Textarea"],
];

export const FormBuilder = ({ rows, published, fields }) => (
  <Window active="Projects">
    <p className="text-[11px] text-slate-400">Sweet Crumbs Website / Forms</p>
    <Title right={<Btn id="form-publish" primary={!published}>{published ? "Unpublish" : "Publish"}</Btn>}>
      <span className="flex items-center gap-2">
        Contact Form <Badge tone={published ? "green" : "gray"}>{published ? "PUBLISHED" : "DRAFT"}</Badge>
      </span>
    </Title>
    <div className="mb-2 flex items-center justify-between">
      <p className="font-medium">Fields</p>
      <Btn id="add-form-field" small primary={false}>
        <FiPlus size={11} /> Add fields
      </Btn>
    </div>
    {rows === 0 ? (
      <p className="text-slate-400">No fields yet</p>
    ) : (
      <Table cols={["Key", "Label", "Type"]} rows={(fields ?? FORM_FIELDS).slice(0, rows)} highlight={rows - 1} />
    )}
    {!fields && rows >= 3 && (
      <p className="mt-2 text-[11px] text-slate-500">Occasion choices: Birthday · Wedding · Other</p>
    )}
  </Window>
);

export const Submissions = () => (
  <Window active="Projects">
    <p className="text-[11px] text-slate-400">Sweet Crumbs Website / Forms / Contact Form</p>
    <Title sub="Messages people sent from your website">Submissions</Title>
    <Table
      cols={["name", "email", "occasion", "message"]}
      rows={[
        ["Rahul Verma", "rahul@mail.com", "Birthday", "Need a 1kg cake for Saturday"],
        ["Anita Joseph", "anita@mail.com", "Wedding", "Can you do a 3-tier cake?"],
      ]}
      highlight={0}
    />
  </Window>
);

// ---------- Connecting Razorpay (matches the four boxes in the Payments tab) ----------

const PAY_STAGES = ["Credentials", "Webhook", "₹1 test payment", "Connected"];

// stage 1-5 keys + popup, 7 webhook test, 8 the ₹1 payment, 9 connected
export const ConnectRazorpay = ({ stage }) => {
  const done = stage >= 9 ? 4 : stage >= 8 ? 2 : stage >= 5 ? 1 : 0;
  const status = stage >= 9 ? "Connected" : stage >= 8 ? "Webhook verified" : stage >= 5 ? "Credentials validated" : "Not connected";
  return (
    <Window active="Projects">
      <ProjectTabs active="Payments" />
      <div className="mb-3 flex items-center gap-2">
        {PAY_STAGES.map((name, i) => (
          <span key={name} className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${i < done ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
            {i < done ? "✓" : i + 1} {name}
          </span>
        ))}
        <span className="ml-auto">
          <Badge tone={stage >= 9 ? "green" : stage >= 5 ? "amber" : "gray"}>{status}</Badge>
        </span>
      </div>

      {stage <= 5 && (
        <Card className="w-80">
          <p className="mb-2 font-semibold text-slate-900">Razorpay Credentials</p>
          <Input id="pay-id" label="Key ID" value={stage >= 1 ? "rzp_test_N4kX8bQ2" : ""} typing={stage === 1} delay={400} placeholder="rzp_test_xxxxxxxx" />
          <Input id="pay-secret" label="Key secret" value={stage >= 2 ? "xxxxxxxxxxxx" : ""} typing={stage === 2} delay={400} mask placeholder="••••••••" />
          <Input id="pay-url" label="Website URL" value={stage >= 3 ? "https://sweetcrumbs.in" : ""} typing={stage === 3} delay={400} placeholder="https://your-site.com" />
          <Btn id="pay-save" small>
            Validate &amp; save
          </Btn>
        </Card>
      )}
      {stage === 5 && (
        <Modal title="Save your webhook details">
          <p className="mb-1 text-[11px] text-slate-500">Webhook URL</p>
          <CopyBox text="https://api.buildfree.dev/…/webhooks/…" copied />
          <p className="mt-2 mb-1 text-[11px] text-slate-500">Webhook secret (shown only once)</p>
          <CopyBox text="whsec_9fK2…" copied />
          <div className="mt-3">
            <Check id="pay-saved" on label="I have copied and saved this secret" />
          </div>
        </Modal>
      )}
      {stage === 7 && (
        <Card className="w-96">
          <p className="mb-1 font-semibold text-slate-900">Webhook Configuration</p>
          <p className="mb-3 text-[11px] text-slate-500">Added the webhook in Razorpay? Let BuildFree check it.</p>
          <Btn id="pay-test" small>
            Test Connection
          </Btn>
        </Card>
      )}
      {stage === 8 && (
        <Card className="w-96">
          <p className="mb-1 font-semibold text-slate-900">₹1 Test Payment</p>
          <p className="mb-3 text-[11px] text-slate-500">Your webhook is verified. Pay ₹1 to finish connecting.</p>
          <Btn id="pay-one" small>
            Pay ₹1
          </Btn>
        </Card>
      )}
      {stage >= 9 && (
        <Card className="w-96 animate-[fade_.5s_ease]">
          <p className="font-semibold text-emerald-700">✓ Razorpay is ready to take payments.</p>
        </Card>
      )}
    </Window>
  );
};

export const RazorpayWebhooks = () => (
  <div className="light-scope flex h-full bg-slate-50 text-[12px] text-slate-700">
    <aside className="w-40 shrink-0 bg-slate-800 p-3 text-slate-300">
      <p className="mb-3 font-bold text-white">Razorpay</p>
      {["Home", "Payments", "Account & Settings", "Webhooks"].map((m) => (
        <p key={m} className={`mb-1 rounded px-2 py-1 ${m === "Webhooks" ? "bg-sky-600 font-medium text-white" : ""}`}>
          {m}
        </p>
      ))}
    </aside>
    <div className="flex-1 p-6">
      <h3 className="mb-3 text-sm font-semibold text-slate-900">Add New Webhook</h3>
      <div className="w-96 rounded-lg border border-slate-200 bg-white p-4">
        <Input label="Webhook URL" value="https://api.buildfree.dev/…/webhooks/…" typing delay={300} />
        <Input label="Secret" value="whsec_9fK2…" typing delay={1500} />
        <p className="mb-2 text-[11px] text-slate-500">Active events: tick the ones listed in BuildFree's setup instructions</p>
        <span data-target="rzp-create" className="inline-block rounded-md bg-sky-600 px-3 py-1.5 font-medium text-white">
          Create Webhook
        </span>
      </div>
    </div>
  </div>
);

export const TeamPage = ({ children, added }) => (
  <Window active="Team">
    <Title sub="People who can add content to your projects" right={<Btn id="new-user"><FiPlus size={12} /> New user</Btn>}>
      Team
    </Title>
    {added ? (
      <Table cols={["Name", "Email", "Projects"]} rows={[["Arjun Nair", "arjun@sweetcrumbs.in", "Sweet Crumbs Website"]]} highlight={0} />
    ) : (
      <p className="text-slate-400">No client users yet</p>
    )}
    {children}
  </Window>
);

export const UserModal = ({ step }) => {
  const vals = [
    ["Name", "Arjun Nair"],
    ["Email", "arjun@sweetcrumbs.in"],
    ["Password", "Welcome@123", true],
  ];
  return (
    <Modal title="New user">
      {vals.map(([label, v, mask], i) => (
        <Input key={label} id={`user-${i}`} label={label} value={i < step ? v : ""} typing={i === step - 1} delay={400} mask={mask} placeholder={label} />
      ))}
      <p className="mb-1 text-[11px] font-medium text-slate-600">Project access</p>
      <div data-target="user-project" className="mb-3">
        <Select value={step >= 4 ? "Sweet Crumbs Website" : "Select a project"} />
      </div>
      <div className="flex justify-end">
        <Btn id="user-create" small>
          Create user
        </Btn>
      </div>
    </Modal>
  );
};

export const UserPortal = () => (
  <Window active="My Projects" portal="user">
    <Title sub="Projects your admin has shared with you">My Projects</Title>
    <Card className="w-64">
      <p data-target="user-proj" className="font-semibold text-slate-900">Sweet Crumbs Website</p>
      <p className="text-[11px] text-slate-500">Collections · Forms · Orders</p>
    </Card>
  </Window>
);

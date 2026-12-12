import { Btn, Input, Modal, Toast, CopyBox } from "../components/MockUI";
import {
  RegisterForm,
  Otp,
  Dashboard,
  ProjectsPage,
  CollectionsList,
  CollectionModal,
  CollectionPage,
  EntryModal,
  KeysPage,
  ApiTester,
  BakerySite,
  FormsPage,
  FormBuilder,
  Submissions,
  ConnectRazorpay,
  RazorpayWebhooks,
  TeamPage,
  UserModal,
  UserPortal,
} from "../components/DemoScreens";
import { Terminal, Editor, BrowserWin, ConsoleBrowser, WpAdmin, WpBox } from "../components/IntegrateScreens";
import { RazorpayWindow, ShopOrders } from "../components/ShopScreens";

// The demo "videos" shown in the guide. Each scene:
//   caption  – the sentence shown under the video
//   target   – data-target id the pointer moves to (optional)
//   click    – show a click on the target
//   duration – how long the scene stays, in ms (default 3200)
//   view     – the screen to draw

const CONTACT_FIELDS = [
  ["name", "Your name", "Text"],
  ["email", "Email address", "Email"],
  ["message", "Message", "Textarea"],
];

const API_KEY = "bf_live_7Gk2Qp9xR4mZ1vW8sT3a91c";

// ---------- the demos ----------

export const DEMOS = {
  signup: {
    title: "Create your account",
    scenes: [
      { caption: "Open the BuildFree sign-up page and type your full name.", target: "reg-0", view: () => <RegisterForm step={1} /> },
      { caption: "Add your email — the verification code is sent here.", target: "reg-1", view: () => <RegisterForm step={2} /> },
      { caption: "Type your company or business name.", target: "reg-2", view: () => <RegisterForm step={3} /> },
      { caption: "Choose a password (type it again in “Confirm Password”).", target: "reg-3", view: () => <RegisterForm step={4} /> },
      { caption: "Click “Create Account”.", target: "reg-submit", click: true, duration: 2200, view: () => <RegisterForm step={5} /> },
      { caption: "Check your email and type the 6-digit code.", target: "otp", view: () => <Otp typing /> },
      { caption: "Click “Verify”. Your account is ready!", target: "otp-submit", click: true, duration: 2200, view: () => <Otp /> },
      { caption: "You land on your Dashboard. It shows your plan and what you can create.", target: "create-project-quick", duration: 3500, view: () => <Dashboard /> },
    ],
  },

  project: {
    title: "Create a project",
    scenes: [
      { caption: "In the left menu, click “Projects”.", target: "menu-Projects", click: true, duration: 2400, view: () => <ProjectsPage /> },
      { caption: "Click “New project”.", target: "new-project", click: true, duration: 2400, view: () => <ProjectsPage /> },
      {
        caption: "Give it a name — usually the name of your website.",
        target: "proj-name",
        view: () => (
          <ProjectsPage>
            <Modal title="New project">
              <Input id="proj-name" label="Project name" value="Sweet Crumbs Website" typing />
              <Input label="Description (optional)" placeholder="What this project is for" />
              <div className="flex justify-end"><Btn small>Create project</Btn></div>
            </Modal>
          </ProjectsPage>
        ),
      },
      {
        caption: "Add a short description so your team knows what it is for.",
        target: "proj-desc",
        view: () => (
          <ProjectsPage>
            <Modal title="New project">
              <Input label="Project name" value="Sweet Crumbs Website" />
              <Input id="proj-desc" label="Description (optional)" value="Cakes and cookies for our online shop" typing />
              <div className="flex justify-end"><Btn id="proj-create" small>Create project</Btn></div>
            </Modal>
          </ProjectsPage>
        ),
      },
      {
        caption: "Click “Create project”.",
        target: "proj-create",
        click: true,
        duration: 2200,
        view: () => (
          <ProjectsPage>
            <Modal title="New project">
              <Input label="Project name" value="Sweet Crumbs Website" />
              <Input label="Description (optional)" value="Cakes and cookies for our online shop" />
              <div className="flex justify-end"><Btn id="proj-create" small>Create project</Btn></div>
            </Modal>
          </ProjectsPage>
        ),
      },
      {
        caption: "Done! Click the project card to open it.",
        target: "project-card",
        duration: 3200,
        view: () => (
          <ProjectsPage withProject>
            <Toast>Project saved</Toast>
          </ProjectsPage>
        ),
      },
    ],
  },

  collection: {
    title: "Create a collection with fields",
    scenes: [
      { caption: "Inside your project, open the “Collections” tab and click “New collection”.", target: "new-collection", click: true, view: () => <CollectionsList /> },
      { caption: "Name the collection. Think of it as a list — here, a list of Products.", target: "col-name", view: () => <CollectionsList><CollectionModal name rows={0} /></CollectionsList> },
      { caption: "Click “Add field” for each detail you want to store. First: name (Text, required).", target: "add-field", click: true, view: () => <CollectionsList><CollectionModal rows={1} typingRow={0} /></CollectionsList> },
      { caption: "Add price as a Number.", target: "add-field", click: true, view: () => <CollectionsList><CollectionModal rows={2} typingRow={1} /></CollectionsList> },
      { caption: "Add photo as an Image, and in_stock as Boolean (a Yes/No tick box).", target: "add-field", click: true, view: () => <CollectionsList><CollectionModal rows={4} typingRow={3} /></CollectionsList> },
      { caption: "Click “Create collection”.", target: "col-create", click: true, duration: 2200, view: () => <CollectionsList><CollectionModal rows={4} /></CollectionsList> },
      { caption: "The collection is created as a DRAFT. Open it.", target: "collection-card", click: true, duration: 2600, view: () => <CollectionsList created><Toast>Collection created successfully</Toast></CollectionsList> },
      { caption: "Click “Publish” so your website is allowed to read it.", target: "publish", click: true, view: () => <CollectionPage /> },
      { caption: "It now says PUBLISHED. You can start adding entries.", target: "new-entry", duration: 3000, view: () => <CollectionPage published /> },
    ],
  },

  entry: {
    title: "Add entries (your content)",
    scenes: [
      { caption: "Open your published collection and click “New entry”.", target: "new-entry", click: true, duration: 2600, view: () => <CollectionPage published /> },
      { caption: "Fill in the name of the product.", target: "entry-0", view: () => <CollectionPage published><EntryModal step={1} /></CollectionPage> },
      { caption: "Type the price — numbers only, no ₹ sign.", target: "entry-1", view: () => <CollectionPage published><EntryModal step={2} /></CollectionPage> },
      { caption: "Choose a photo from your computer.", target: "entry-photo", click: true, view: () => <CollectionPage published><EntryModal step={3} /></CollectionPage> },
      { caption: "Tick in_stock if the product is available.", target: "entry-stock", click: true, duration: 2400, view: () => <CollectionPage published><EntryModal step={4} /></CollectionPage> },
      { caption: "Click “Save entry”.", target: "entry-save", click: true, duration: 2200, view: () => <CollectionPage published><EntryModal step={4} /></CollectionPage> },
      { caption: "Your entry appears in the list. Repeat for every product.", target: "new-entry", duration: 3400, view: () => <CollectionPage published entries={2} highlight={1}><Toast>Record saved</Toast></CollectionPage> },
    ],
  },

  apikey: {
    title: "Create an API key",
    scenes: [
      { caption: "Open the “API Keys” tab and click “New API key”.", target: "new-key", click: true, duration: 2600, view: () => <KeysPage /> },
      {
        caption: "Give the key a name so you remember where it is used.",
        target: "key-name",
        view: () => (
          <KeysPage>
            <Modal title="New API key">
              <Input id="key-name" label="Name" value="Website key" typing />
              <div className="flex justify-end"><Btn id="key-create" small>Create</Btn></div>
            </Modal>
          </KeysPage>
        ),
      },
      {
        caption: "Click “Create”.",
        target: "key-create",
        click: true,
        duration: 2200,
        view: () => (
          <KeysPage>
            <Modal title="New API key">
              <Input label="Name" value="Website key" />
              <div className="flex justify-end"><Btn id="key-create" small>Create</Btn></div>
            </Modal>
          </KeysPage>
        ),
      },
      {
        caption: "Important: the full key is shown only ONCE. Click “Copy”.",
        target: "key-copy",
        click: true,
        duration: 3800,
        view: () => (
          <KeysPage>
            <Modal title="Copy your API key">
              <p className="mb-2 rounded-md bg-amber-50 p-2 text-[11px] text-amber-700">
                This is the only time the full key is shown. Once you close this dialog it cannot be retrieved again.
              </p>
              <CopyBox id="key-copy" text={API_KEY} copied />
              <div className="mt-3 flex justify-end"><Btn id="key-saved" small>I've saved it</Btn></div>
            </Modal>
          </KeysPage>
        ),
      },
      {
        caption: "Paste it somewhere safe (or send it to your web developer), then click “I've saved it”.",
        target: "key-saved",
        click: true,
        duration: 3200,
        view: () => (
          <KeysPage>
            <Modal title="Copy your API key">
              <CopyBox text={API_KEY} copied />
              <div className="mt-3 flex justify-end"><Btn id="key-saved" small>I've saved it</Btn></div>
            </Modal>
          </KeysPage>
        ),
      },
      { caption: "The key is now Active. Your website can use it.", duration: 2800, view: () => <KeysPage hasKey /> },
    ],
  },

  website: {
    title: "Show your content on your website",
    scenes: [
      { caption: "Open the “API” tab. Pick the collection you want — Products.", target: "endpoint", click: true, view: () => <ApiTester /> },
      { caption: "Paste your API key.", target: "api-key", view: () => <ApiTester keyTyped="typing" /> },
      { caption: "Click “Send request” to test it.", target: "send", click: true, duration: 2400, view: () => <ApiTester keyTyped /> },
      { caption: "You see your products as data. This is exactly what your website receives.", target: "send", duration: 4000, view: () => <ApiTester keyTyped sent /> },
      { caption: "Your website shows the products. Add a new entry in BuildFree and the site updates — no code change.", duration: 4500, view: () => <BakerySite /> },
    ],
  },

  form: {
    title: "Build a contact form",
    scenes: [
      { caption: "Open the “Forms” tab and click “New form”.", target: "new-form", click: true, duration: 2600, view: () => <FormsPage /> },
      {
        caption: "Type a name for the form.",
        target: "form-name",
        view: () => (
          <FormsPage>
            <Modal title="New form">
              <Input id="form-name" label="Name" value="Contact Form" typing />
              <Input label="Slug" value="contact-form" />
              <Input label="Description" value="Customer contact form" />
              <div className="flex justify-end"><Btn id="form-create" small>Create form</Btn></div>
            </Modal>
          </FormsPage>
        ),
      },
      {
        caption: "Click “Create form”, then open it.",
        target: "form-card",
        click: true,
        view: () => (
          <FormsPage created>
            <Toast>Form created successfully</Toast>
          </FormsPage>
        ),
      },
      { caption: "Click “Add fields”. Add Your name (Text) and Email address (Email).", target: "add-form-field", click: true, view: () => <FormBuilder rows={2} /> },
      { caption: "Add Occasion as a Select — type each choice and press Enter.", target: "add-form-field", click: true, view: () => <FormBuilder rows={3} /> },
      { caption: "Add Message as a Textarea for longer text.", target: "add-form-field", click: true, view: () => <FormBuilder rows={4} /> },
      { caption: "Click “Publish”. Now the form can accept messages.", target: "form-publish", click: true, view: () => <FormBuilder rows={4} published /> },
      { caption: "Every message sent from your website shows up under Submissions.", duration: 4000, view: () => <Submissions /> },
    ],
  },

  payments: {
    title: "Link Razorpay to your project",
    scenes: [
      { caption: "In Razorpay go to Account & Settings → API Keys and generate a Test Key. In BuildFree open Payments and paste the Key ID.", target: "pay-id", duration: 5000, view: () => <ConnectRazorpay stage={1} /> },
      { caption: "Paste the Key secret.", target: "pay-secret", duration: 3200, view: () => <ConnectRazorpay stage={2} /> },
      { caption: "Type your website address (the full address, starting with https://).", target: "pay-url", duration: 3800, view: () => <ConnectRazorpay stage={3} /> },
      { caption: "Click “Validate & save”.", target: "pay-save", click: true, duration: 2600, view: () => <ConnectRazorpay stage={4} /> },
      { caption: "Copy the webhook URL and secret. The secret is shown only once. Tick the box.", target: "pay-saved", click: true, duration: 5000, view: () => <ConnectRazorpay stage={5} /> },
      { caption: "In Razorpay go to Settings → Webhooks, add a new webhook, paste both and create it.", target: "rzp-create", click: true, duration: 5000, view: () => <RazorpayWebhooks /> },
      { caption: "Back in BuildFree click “Test Connection”.", target: "pay-test", click: true, duration: 3200, view: () => <ConnectRazorpay stage={7} /> },
      { caption: "Click “Pay ₹1” and complete the test payment.", target: "pay-one", click: true, duration: 3400, view: () => <ConnectRazorpay stage={8} /> },
      { caption: "The status says Connected. Your project can now take payments.", duration: 4000, view: () => <ConnectRazorpay stage={9} /> },
    ],
  },

  team: {
    title: "Add a team member",
    scenes: [
      { caption: "In the left menu click “Team”, then “New user”.", target: "new-user", click: true, duration: 2600, view: () => <TeamPage /> },
      { caption: "Type their name.", target: "user-0", view: () => <TeamPage><UserModal step={1} /></TeamPage> },
      { caption: "Type their email — they use it to sign in.", target: "user-1", view: () => <TeamPage><UserModal step={2} /></TeamPage> },
      { caption: "Set a starting password and share it with them privately.", target: "user-2", view: () => <TeamPage><UserModal step={3} /></TeamPage> },
      { caption: "Choose which project they can work on.", target: "user-project", click: true, view: () => <TeamPage><UserModal step={4} /></TeamPage> },
      { caption: "Click “Create user”.", target: "user-create", click: true, duration: 2200, view: () => <TeamPage><UserModal step={4} /></TeamPage> },
      { caption: "They're added to your team.", duration: 2600, view: () => <TeamPage added><Toast>User saved</Toast></TeamPage> },
      { caption: "When they sign in, they only see the projects you shared — and can add entries there.", target: "user-proj", duration: 4000, view: () => <UserPortal /> },
    ],
  },

  // ---- The short "see it in the console" videos, one per kind of website ----

  consoleHtml: {
    title: "HTML: see your products in the console",
    scenes: [
      { caption: "Open Notepad (or any text editor) and save a new file called index.html.", target: "ed-file", duration: 3200, view: () => <Editor file="index.html" empty /> },
      {
        caption: "Paste the code. These lines are the only ones that use BuildFree.",
        target: "ed-mark",
        duration: 4200,
        view: () => (
          <Editor
            file="index.html"
            mark={[3, 5, 6]}
            lines={[
              "<script type=\"module\">",
              "  import { BuildFree } from \"https://esm.sh/buildfree@1.0.10\";",
              "  const buildfree = new BuildFree({ apiKey: \"cms_live_paste-your-api-key-here\" });",
              "  const result = await buildfree.getRecords({",
              "    projectSlug: \"your-project-slug\",",
              "    collectionSlug: \"products\",",
              "  });",
              "  console.log(result);",
              "</script>",
            ]}
          />
        ),
      },
      {
        caption: "Type your own API key, project slug and collection slug. Save.",
        target: "ed-mark",
        duration: 4200,
        view: () => (
          <Editor
            file="index.html"
            mark={[3, 5, 6]}
            lines={[
              "<script type=\"module\">",
              "  import { BuildFree } from \"https://esm.sh/buildfree@1.0.10\";",
              "  const buildfree = new BuildFree({ apiKey: \"cms_live_7Gk2Qp9xR4mZ1v…\" });",
              "  const result = await buildfree.getRecords({",
              "    projectSlug: \"sweet-crumbs\",",
              "    collectionSlug: \"products\",",
              "  });",
              "  console.log(result);",
              "</script>",
            ]}
          />
        ),
      },
      { caption: "Double-click index.html. It opens in your browser. Press F12 and click the Console tab.", target: "browser-url", duration: 3200, view: () => <BrowserWin url="file:///C:/my-shop/index.html" withForm={false} title="" /> },
      {
        caption: "That is your result. Click the arrow to open it: data is your list of products.",
        target: "devtools",
        duration: 5200,
        view: () => (
          <ConsoleBrowser
            url="file:///C:/my-shop/index.html"
            lines={[
              ["{success: true, data: Array(2)}", 0],
              ["success: true", 1],
              ["data: Array(2)", 1],
              ["0: {recordId: '6650f1a2…', data: {name: 'Chocolate Truffle Cake', price: 450}, media: Array(1)}", 2],
              ["1: {recordId: '6650f1a2…', data: {name: 'Butter Cookies (box)', price: 180}, media: Array(0)}", 2],
            ]}
          />
        ),
      },
    ],
  },

  consoleReact: {
    title: "React: see your products in the console",
    scenes: [
      {
        caption: "Create a React app, go inside, and install the buildfree package.",
        target: "term-cmd",
        duration: 4200,
        view: () => <Terminal folder="projects" lines={[["cmd", "npm create vite@latest my-shop -- --template react --no-interactive"], ["cmd", "cd my-shop"], ["cmd", "npm install buildfree"], ["ok", "✓ added 52 packages"]]} />,
      },
      {
        caption: "Open src/App.jsx, replace everything with the code, and type your key, project slug and collection slug.",
        target: "ed-mark",
        duration: 4600,
        view: () => (
          <Editor
            file="src/App.jsx"
            mark={[4, 9]}
            lines={[
              "import { BuildFree } from \"buildfree\";",
              "",
              "const buildfree = new BuildFree({ apiKey: \"cms_live_7Gk2Qp9xR4mZ1v…\" });",
              "",
              "useEffect(() => {",
              "  buildfree",
              "    .getRecords({ projectSlug: \"sweet-crumbs\", collectionSlug: \"products\" })",
              "    .then((result) => console.log(result));",
              "}, []);",
            ]}
          />
        ),
      },
      { caption: "Run npm run dev, then open the address it shows.", target: "term-cmd", duration: 3400, view: () => <Terminal folder="my-shop" lines={[["cmd", "npm run dev"], ["out", "VITE ready in 320 ms"], ["ok", "➜  Local:  http://localhost:5173/"]]} /> },
      {
        caption: "Press F12, open the Console. Your products are printed (React shows it twice while developing — that is normal).",
        target: "devtools",
        duration: 5000,
        view: () => (
          <ConsoleBrowser
            url="localhost:5173"
            lines={[
              ["{success: true, data: Array(2)}", 0],
              ["{success: true, data: Array(2)}", 0],
            ]}
          />
        ),
      },
    ],
  },

  consoleNext: {
    title: "Next.js: see your products in the terminal",
    scenes: [
      {
        caption: "Create the project, go inside, and install the buildfree package.",
        target: "term-cmd",
        duration: 4200,
        view: () => <Terminal folder="projects" lines={[["cmd", "npx create-next-app@latest my-shop --js --app …"], ["cmd", "cd my-shop"], ["cmd", "npm install buildfree"], ["ok", "✓ added 28 packages"]]} />,
      },
      {
        caption: "Open app/page.js, replace everything with the code, and type your key, project slug and collection slug.",
        target: "ed-mark",
        duration: 4600,
        view: () => (
          <Editor
            file="app/page.js"
            mark={[2, 4, 5]}
            lines={[
              "async function Products() {",
              "  const buildfree = new BuildFree({ apiKey: \"cms_live_7Gk2Qp9xR4mZ1v…\" });",
              "  const result = await buildfree.getRecords({",
              "    projectSlug: \"sweet-crumbs\",",
              "    collectionSlug: \"products\",",
              "  });",
              "  console.log(JSON.stringify(result, null, 2));",
              "}",
            ]}
          />
        ),
      },
      { caption: "Run npm run dev and open http://localhost:3000 in your browser once.", target: "term-cmd", duration: 3400, view: () => <Terminal folder="my-shop" lines={[["cmd", "npm run dev"], ["out", "▲ Next.js"], ["ok", "- Local:  http://localhost:3000"], ["ok", "✓ Ready"]]} /> },
      {
        caption: "Look at the terminal. Your products are printed there.",
        target: "term-cmd",
        duration: 5200,
        view: () => (
          <Terminal
            folder="my-shop"
            lines={[
              ["ok", "✓ Ready"],
              ["out", "{"],
              ["out", "  \"success\": true,"],
              ["out", "  \"data\": ["],
              ["out", "    { \"recordId\": \"6650f1a2…\","],
              ["out", "      \"data\": { \"name\": \"Chocolate Truffle Cake\", \"price\": 450 } },"],
              ["out", "    …"],
              ["out", "  ]"],
              ["out", "}"],
            ]}
          />
        ),
      },
    ],
  },

  consoleAngular: {
    title: "Angular: see your products in the console",
    scenes: [
      {
        caption: "Create the project, go inside, and install the buildfree package.",
        target: "term-cmd",
        duration: 4200,
        view: () => <Terminal folder="projects" lines={[["cmd", "npx @angular/cli new my-shop"], ["cmd", "cd my-shop"], ["cmd", "npm install buildfree"], ["ok", "✓ added 14 packages"]]} />,
      },
      {
        caption: "Open src/app/app.ts, replace everything with the code, and type your key, project slug and collection slug.",
        target: "ed-mark",
        duration: 4600,
        view: () => (
          <Editor
            file="src/app/app.ts"
            mark={[2, 5]}
            lines={[
              "constructor() {",
              "  const buildfree = new BuildFree({ apiKey: 'cms_live_7Gk2Qp9xR4mZ1v…' });",
              "",
              "  buildfree",
              "    .getRecords({ projectSlug: 'sweet-crumbs', collectionSlug: 'products' })",
              "    .then((result) => console.log(result));",
              "}",
            ]}
          />
        ),
      },
      { caption: "Run npm start, then open the address it shows.", target: "term-cmd", duration: 3400, view: () => <Terminal folder="my-shop" lines={[["cmd", "npm start"], ["out", "Application bundle generation complete."], ["ok", "➜  Local:  http://localhost:4200/"]]} /> },
      {
        caption: "Press F12, open the Console. Your products are printed.",
        target: "devtools",
        duration: 5000,
        view: () => <ConsoleBrowser url="localhost:4200" lines={[["{success: true, data: Array(2)}", 0]]} />,
      },
    ],
  },

  consoleWordpress: {
    title: "WordPress: see your products in the console",
    scenes: [
      {
        caption: "In WordPress go to Pages → Add New. Click the + button and add a “Custom HTML” block.",
        target: "wp-Pages",
        click: true,
        duration: 4000,
        view: () => (
          <WpAdmin active="Pages" title="Add New Page">
            <p className="mb-2 rounded border border-slate-300 bg-white px-2 py-1">Console test</p>
            <WpBox>
              <p className="mb-1 font-sans text-[10px] uppercase text-slate-500">Custom HTML</p>
              <p className="text-slate-500">Write HTML…</p>
            </WpBox>
          </WpAdmin>
        ),
      },
      {
        caption: "Paste the code and type your API key, project slug and collection slug.",
        target: "wp-mark",
        duration: 4400,
        view: () => (
          <WpAdmin active="Pages" title="Add New Page">
            <p className="mb-2 rounded border border-slate-300 bg-white px-2 py-1">Console test</p>
            <WpBox tall>
              <p className="text-slate-400">&lt;script type="module"&gt;</p>
              <p data-target="wp-mark" className="bg-amber-100 px-1">const buildfree = new BuildFree({"{"} apiKey: "cms_live_7Gk2…" {"}"});</p>
              <p className="bg-amber-100 px-1">projectSlug: "sweet-crumbs", collectionSlug: "products"</p>
              <p>console.log(result);</p>
            </WpBox>
          </WpAdmin>
        ),
      },
      {
        caption: "Click Preview (or Publish) and open the page. Press F12 and click the Console tab.",
        target: "wp-Pages",
        duration: 3200,
        view: () => (
          <WpAdmin active="Pages" title="Add New Page">
            <p className="mb-2 rounded border border-slate-300 bg-white px-2 py-1">Console test</p>
            <span data-target="wp-Pages" className="mt-1 inline-block rounded bg-sky-600 px-3 py-1 font-sans text-white">Preview</span>
          </WpAdmin>
        ),
      },
      {
        caption: "Your products are printed in the console.",
        target: "devtools",
        duration: 5000,
        view: () => <ConsoleBrowser url="mysite.com/console-test" lines={[["{success: true, data: Array(2)}", 0]]} />,
      },
    ],
  },

  integrateHtml: {
    title: "Put your content on an HTML page",
    scenes: [
      { caption: "Open Notepad (or any text editor) and save a new file called index.html.", target: "ed-file", duration: 3400, view: () => <Editor file="index.html" empty /> },
      {
        caption: "Copy the code from this page and paste it into the file. One import line loads the buildfree package.",
        target: "ed-mark",
        duration: 4200,
        view: () => (
          <Editor
            file="index.html"
            mark={[2]}
            lines={[
              "<script type=\"module\">",
              "  import { BuildFree } from \"https://esm.sh/buildfree@1.0.10\";",
              "",
              "  const API_KEY = \"cms_live_paste-your-api-key-here\";",
              "  const PROJECT = \"your-project-slug\";",
              "  const buildfree = new BuildFree({ apiKey: API_KEY });",
              "",
              "  const result = await buildfree.getRecords({",
              "    projectSlug: PROJECT, collectionSlug: \"products\" });",
              "</script>",
            ]}
          />
        ),
      },
      {
        caption: "Replace the example key and project slug with your own. Then save.",
        target: "ed-mark",
        duration: 4200,
        view: () => (
          <Editor
            file="index.html"
            mark={[4, 5]}
            lines={[
              "<script type=\"module\">",
              "  import { BuildFree } from \"https://esm.sh/buildfree@1.0.10\";",
              "",
              "  const API_KEY = \"cms_live_7Gk2Qp9xR4mZ1v…\";",
              "  const PROJECT = \"sweet-crumbs\";",
              "  const buildfree = new BuildFree({ apiKey: API_KEY });",
              "",
              "  const result = await buildfree.getRecords({",
              "    projectSlug: PROJECT, collectionSlug: \"products\" });",
              "</script>",
            ]}
          />
        ),
      },
      { caption: "Double-click index.html. It opens in your browser.", target: "browser-url", duration: 2800, view: () => <BrowserWin url="file:///C:/my-shop/index.html" loading /> },
      { caption: "Your BuildFree products appear. Add an entry in BuildFree, refresh — it shows up.", duration: 4200, view: () => <BrowserWin url="file:///C:/my-shop/index.html" /> },
    ],
  },

  integrateReact: {
    title: "Put your content on a React site (starter kit)",
    scenes: [
      {
        caption: "Unzip the starter kit, open the folder in a terminal and run npm install. This includes the buildfree package.",
        target: "term-cmd",
        duration: 3800,
        view: () => <Terminal folder="my-buildfree-site" lines={[["cmd", "npm install"], ["out", "added 47 packages in 16s"], ["ok", "✓ done"]]} />,
      },
      {
        caption: "Rename .env.example to .env and put in your API key and project slug.",
        target: "ed-mark",
        duration: 4200,
        view: () => (
          <Editor
            file=".env"
            mark={[1, 2]}
            lines={["VITE_BUILDFREE_API_KEY=cms_live_7Gk2Qp9xR4mZ1v…", "VITE_BUILDFREE_PROJECT=sweet-crumbs"]}
          />
        ),
      },
      {
        caption: "Run npm run dev to start your website.",
        target: "term-cmd",
        duration: 3800,
        view: () => <Terminal folder="my-buildfree-site" lines={[["cmd", "npm run dev"], ["out", "VITE ready in 320 ms"], ["ok", "➜  Local:  http://localhost:5173/"]]} />,
      },
      { caption: "Open that address. Your products are live, straight from BuildFree.", duration: 4200, view: () => <BrowserWin url="localhost:5173" /> },
    ],
  },

  integrateNext: {
    title: "Put your content on a Next.js site",
    scenes: [
      {
        caption: "Create the project, go inside, and install the buildfree package.",
        target: "term-cmd",
        duration: 4200,
        view: () => <Terminal folder="projects" lines={[["cmd", "npx create-next-app@latest my-shop --js --app …"], ["cmd", "cd my-shop"], ["cmd", "npm install buildfree"], ["ok", "✓ added 28 packages"]]} />,
      },
      {
        caption: "Create .env.local and paste your API key and project slug. Next.js reads it by itself.",
        target: "ed-mark",
        duration: 4000,
        view: () => (
          <Editor
            file=".env.local"
            mark={[1, 2]}
            lines={["BUILDFREE_API_KEY=cms_live_7Gk2Qp9xR4mZ1v…", "BUILDFREE_PROJECT=sweet-crumbs"]}
          />
        ),
      },
      {
        caption: "Create lib/buildfree.js — the one place that creates the client, on the server.",
        target: "ed-mark",
        duration: 3800,
        view: () => (
          <Editor
            file="lib/buildfree.js"
            mark={[5]}
            lines={[
              "import { BuildFree } from \"buildfree\";",
              "",
              "// Runs only on the server, so the key",
              "// is never sent to a visitor's browser.",
              "export const getBuildFree = () =>",
              "  new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY });",
              "export const projectSlug = process.env.BUILDFREE_PROJECT;",
            ]}
          />
        ),
      },
      {
        caption: "In app/page.js the page asks for your products with getRecords() — no extra server.",
        target: "ed-mark",
        duration: 4400,
        view: () => (
          <Editor
            file="app/page.js"
            mark={[4, 5, 6, 7]}
            lines={[
              "async function Products() {",
              "  await connection();",
              "",
              "  const products = await getBuildFree().getRecords({",
              "    projectSlug,",
              "    collectionSlug: \"products\",",
              "  });",
              "  return products.data.map((item) => <Card … />);",
              "}",
            ]}
          />
        ),
      },
      {
        caption: "Start it with npm run dev.",
        target: "term-cmd",
        duration: 3400,
        view: () => <Terminal folder="my-shop" lines={[["cmd", "npm run dev"], ["out", "▲ Next.js"], ["ok", "- Local:  http://localhost:3000"], ["ok", "✓ Ready"]]} />,
      },
      { caption: "Open that address. Your BuildFree products are on the page.", duration: 4000, view: () => <BrowserWin url="localhost:3000" /> },
    ],
  },

  integrateAngular: {
    title: "Put your content on an Angular site",
    scenes: [
      {
        caption: "Create the project (skip if you have one), go inside, and install the buildfree package.",
        target: "term-cmd",
        duration: 4200,
        view: () => <Terminal folder="projects" lines={[["cmd", "npx @angular/cli new my-shop"], ["cmd", "cd my-shop"], ["cmd", "npm install buildfree"], ["ok", "✓ added 14 packages"]]} />,
      },
      {
        caption: "Create buildfree.service.ts, paste the code and put in your API key and project slug.",
        target: "ed-mark",
        duration: 4400,
        view: () => (
          <Editor
            file="buildfree.service.ts"
            mark={[3, 4]}
            lines={[
              "import { BuildFree } from 'buildfree';",
              "",
              "const API_KEY = 'cms_live_7Gk2Qp9xR4mZ1v…';",
              "const PROJECT = 'sweet-crumbs';",
              "",
              "@Injectable({ providedIn: 'root' })",
              "export class BuildFreeService {",
              "  private buildfree = new BuildFree({ apiKey: API_KEY });",
              "}",
            ]}
          />
        ),
      },
      {
        caption: "The service asks for your products with getRecords() — no server needed.",
        target: "ed-mark",
        duration: 3800,
        view: () => (
          <Editor
            file="buildfree.service.ts"
            mark={[2, 3]}
            lines={[
              "  // The products collection",
              "  products() {",
              "    return this.buildfree.getRecords({",
              "      projectSlug: PROJECT, collectionSlug: 'products' });",
              "  }",
            ]}
          />
        ),
      },
      {
        caption: "Add the products and contact components, and place their tags in your main page.",
        target: "ed-mark",
        duration: 3800,
        view: () => (
          <Editor
            file="app.ts"
            mark={[6]}
            lines={[
              "@Component({",
              "  selector: 'app-root',",
              "  imports: [ProductsComponent, ContactComponent],",
              "  template: `",
              "    <h1>My Shop</h1>",
              "    <app-products />",
              "    <app-contact />",
              "  `,",
              "})",
            ]}
          />
        ),
      },
      { caption: "Run npm start.", target: "term-cmd", duration: 3200, view: () => <Terminal folder="my-shop" lines={[["cmd", "npm start"], ["out", "Application bundle generation complete."], ["ok", "➜  Local:  http://localhost:4200/"]]} /> },
      { caption: "Open http://localhost:4200 — your products are on the page.", duration: 4000, view: () => <BrowserWin url="localhost:4200" /> },
    ],
  },

  integrateWordpress: {
    title: "Put your content on a WordPress site",
    scenes: [
      {
        caption: "In WordPress go to Plugins → Add New. Search for “Code Snippets”, then Install and Activate.",
        target: "wp-Plugins",
        click: true,
        duration: 4200,
        view: () => (
          <WpAdmin active="Plugins" title="Add Plugins">
            <WpBox>
              <p className="font-sans font-semibold text-slate-900">Code Snippets</p>
              <p className="mb-2 font-sans text-slate-500">Run PHP snippets on your site, without editing theme files.</p>
              <span className="rounded bg-sky-600 px-3 py-1 font-sans text-white">Install Now</span>
            </WpBox>
          </WpAdmin>
        ),
      },
      {
        caption: "Go to Snippets → Add New. Paste the BuildFree code.",
        target: "wp-Snippets",
        click: true,
        duration: 3600,
        view: () => (
          <WpAdmin active="Snippets" title="Add New Snippet">
            <p className="mb-2 rounded border border-slate-300 bg-white px-2 py-1">BuildFree</p>
            <WpBox tall>
              <p className="text-slate-400">// BuildFree for WordPress</p>
              <p>function buildfree_request( … ) {"{ … }"}</p>
              <p>add_shortcode( 'buildfree_products', … );</p>
            </WpBox>
          </WpAdmin>
        ),
      },
      {
        caption: "At the top, replace the example API key and project slug with your own.",
        target: "wp-mark",
        duration: 4000,
        view: () => (
          <WpAdmin active="Snippets" title="Add New Snippet">
            <p className="mb-2 rounded border border-slate-300 bg-white px-2 py-1">BuildFree</p>
            <WpBox tall>
              <p data-target="wp-mark" className="bg-amber-100 px-1">define( 'BUILDFREE_API_KEY', 'cms_live_7Gk2Qp9xR4mZ1v…' );</p>
              <p className="bg-amber-100 px-1">define( 'BUILDFREE_PROJECT', 'sweet-crumbs' );</p>
              <p className="mt-2 text-slate-400">function buildfree_request( … ) {"{ … }"}</p>
            </WpBox>
            <span className="mt-3 inline-block rounded bg-sky-600 px-3 py-1 font-sans text-white">Save Changes and Activate</span>
          </WpAdmin>
        ),
      },
      {
        caption: "Create a page. Add a Shortcode block and type [buildfree_products]. Click Publish.",
        target: "wp-Pages",
        click: true,
        duration: 4200,
        view: () => (
          <WpAdmin active="Pages" title="Add New Page">
            <p className="mb-2 rounded border border-slate-300 bg-white px-2 py-1">Our Shop</p>
            <WpBox>
              <p className="mb-1 font-sans text-[10px] uppercase text-slate-400">Shortcode</p>
              <p>[buildfree_products]</p>
            </WpBox>
            <span className="mt-3 inline-block rounded bg-sky-600 px-3 py-1 font-sans text-white">Publish</span>
          </WpAdmin>
        ),
      },
      { caption: "Open the page. Your BuildFree products are on your WordPress site.", duration: 4200, view: () => <BrowserWin url="mysite.com/our-shop" title="Our Shop" /> },
    ],
  },

  payFlow: {
    title: "A payment, start to finish",
    scenes: [
      { caption: "First make a form: open the Forms tab and click “New form”. Name it Contact Form.", target: "new-form", click: true, duration: 3600, view: () => <FormsPage /> },
      { caption: "Add the fields name, email and message, then click Publish.", target: "form-publish", click: true, duration: 4000, view: () => <FormBuilder rows={3} fields={CONTACT_FIELDS} /> },
      {
        caption: "Paste the payment code into pay.html and type your key, project slug and form slug.",
        target: "ed-mark",
        duration: 4600,
        view: () => (
          <Editor
            file="pay.html"
            mark={[1, 2, 3, 4]}
            lines={[
              "const API_KEY = \"cms_live_7Gk2Qp9x…\";",
              "const PROJECT_SLUG = \"sweet-crumbs-website\";",
              "const COLLECTION_SLUG = \"products\";",
              "const FORM_SLUG = \"contact-form\";",
              "",
              "const saved = await buildfree.submitForm({ … });",
              "const order = await buildfree.createOrder({",
              "  recordId, submissionId, amount });",
              "new Razorpay({ … }).open();",
            ]}
          />
        ),
      },
      { caption: "Open pay.html, press F12 for the console, fill in the form and click Pay now.", target: "devtools", duration: 3600, view: () => <ConsoleBrowser url="file:///C:/my-shop/pay.html" pageText="Name · Email · Message   [ Pay now ]" lines={[]} /> },
      {
        caption: "A: the product is found. B: your form is saved and gives a submissionId.",
        target: "devtools",
        duration: 4800,
        view: () => (
          <ConsoleBrowser
            url="file:///C:/my-shop/pay.html"
            pageText="Name · Email · Message   [ Pay now ]"
            lines={[
              ["A. Product recordId: 6650f1a2… | amount in paise: 45000", 0],
              ["B. Form saved. submissionId: 6651a9d2…", 0],
            ]}
          />
        ),
      },
      {
        caption: "C: createOrder gets recordId, submissionId and amount. D: the Razorpay window opens.",
        target: "devtools",
        duration: 4800,
        view: () => (
          <ConsoleBrowser
            url="file:///C:/my-shop/pay.html"
            pageText="Name · Email · Message   [ Pay now ]"
            lines={[
              ["A. Product recordId: 6650f1a2… | amount in paise: 45000", 0],
              ["B. Form saved. submissionId: 6651a9d2…", 0],
              ["C. Order created. razorpayOrderId: order_Qx7L… | keyId: rzp_test_…", 0],
              ["D. Razorpay window opened", 0],
            ]}
          />
        ),
      },
      { caption: "The customer pays in the Razorpay window.", target: "rzp-upi", click: true, duration: 3800, view: () => <RazorpayWindow /> },
      { caption: "The order appears in BuildFree under Orders.", duration: 4200, view: () => <ShopOrders /> },
    ],
  },
};

// "The BuildFree package", "Integrate BuildFree with your site" (five platforms) and "Let an AI tool do it".
// Everything is built around the official npm package: https://www.npmjs.com/package/buildfree
// The code shown on the page is read straight from the tested files in /my-buildfree-site and
// /snippets, so the page and the downloads never disagree.
import buildfreeJsCode from "../../my-buildfree-site/src/buildfree.js?raw";
import productsCode from "../../my-buildfree-site/src/Products.jsx?raw";
import contactCode from "../../my-buildfree-site/src/ContactForm.jsx?raw";
import buyCode from "../../my-buildfree-site/src/BuyButton.jsx?raw";
import appCode from "../../my-buildfree-site/src/App.jsx?raw";
import envCode from "../../my-buildfree-site/.env.example?raw";
import serverCode from "../../snippets/server/server.mjs?raw";
import serverPageCode from "../../snippets/server/index.html?raw";
import htmlCode from "../../snippets/html/index.html?raw";
import ngServiceCode from "../../snippets/angular/buildfree.service.ts?raw";
import ngProductsCode from "../../snippets/angular/products.component.ts?raw";
import ngContactCode from "../../snippets/angular/contact.component.ts?raw";
import ngAppCode from "../../snippets/angular/app.snippet.ts?raw";
import wpCode from "../../snippets/wordpress/buildfree-snippet.php?raw";
import minHtmlCode from "../../snippets/minimal/html.html?raw";
import minReactCode from "../../snippets/minimal/react-App.jsx?raw";
import minNextCode from "../../snippets/minimal/next-page.js?raw";
import minAngularCode from "../../snippets/minimal/angular-app.ts?raw";
import minWpCode from "../../snippets/minimal/wordpress.html?raw";
import nextLibCode from "../../snippets/nextjs/lib/buildfree.js?raw";
import nextPageCode from "../../snippets/nextjs/app/page.js?raw";
import nextFormCode from "../../snippets/nextjs/app/ContactForm.js?raw";
import nextRouteCode from "../../snippets/nextjs/app/api/contact/route.js?raw";

import getRecordsCode from "../../snippets/node/get-records.mjs?raw";
import getRecordCode from "../../snippets/node/get-record.mjs?raw";
import getFormCode from "../../snippets/node/get-form.mjs?raw";
import submitFormCode from "../../snippets/node/submit-form.mjs?raw";
import uploadFileCode from "../../snippets/node/upload-file.mjs?raw";
import createOrderCode from "../../snippets/node/create-order.mjs?raw";
// What each script printed when it was run (see README: how these were captured)
import OUTPUTS from "./sdk-outputs.json";

// Every minimal form snippet (get a form, submit a form, submit an image) for every platform
const FORM_FILES = import.meta.glob("../../snippets/forms/*/*", { query: "?raw", import: "default", eager: true });
const FORM_EXT = { html: "html", wordpress: "html", react: "jsx", nextjs: "js", angular: "ts" };
const WHERE = {
  html: "index.html",
  react: "src/App.jsx",
  nextjs: "app/page.js",
  angular: "src/app/app.ts",
  wordpress: "the Custom HTML block",
};

export const KIT_URL = "/buildfree-starter-kit.zip";
export const AI_FILE_URL = "/BUILDFREE.md";
export const NPM_URL = "https://www.npmjs.com/package/buildfree";

const NODE_STEP = {
  title: "Install Node.js",
  text: "Node.js is the free program that runs website projects on your computer. Go to nodejs.org, download the version marked “LTS” and install it like any other app (click Next until it finishes). Then open a terminal (Windows: search “Command Prompt”; Mac: search “Terminal”) and type:",
  cmd: "node -v",
  check: "You should see a version number of v20 or higher, like v22.x.x. If it says “not recognized”, close the terminal and open a new one.",
};

const TERMINAL_STEP = {
  title: "Open your folder in a terminal",
  text: "Windows: open the folder, click the address bar at the top, type cmd and press Enter. Mac: right-click the folder → New Terminal at Folder.",
};

const SERVER_ENV = "BUILDFREE_API_KEY=cms_live_paste-your-api-key-here\nBUILDFREE_PROJECT=your-project-slug\n";

const KEY_WARNING = "The .env file is your secret. Never email it, post it, or paste it into an AI chat.";

// ---------- Step: the BuildFree package ----------

export const SDK = {
  intro:
    "The buildfree package is the official, ready-made way for your website to talk to BuildFree. Instead of writing web requests yourself, you call one short command — like getRecords() — and BuildFree's content comes back.",
  needs: [
    ["Your API key", "Project → API Keys tab. It always starts with cms_live_ — the package refuses anything else."],
    ["Node.js 20 or newer", "Runs the test files below in a terminal, and builds React, Angular and Next.js sites. A plain HTML page does not need it."],
  ],
  steps: [
    NODE_STEP,
    {
      title: "Install the package",
      text: "In a terminal, inside your project folder, run the command below. It downloads buildfree and the one small helper it needs.",
      cmd: "npm install buildfree",
      check: "It finishes with a line like “added … packages”. Yellow warnings are fine.",
    },
    {
      title: "Keep your key and project in a .env file",
      text: "Create a text file called .env in the same folder and paste your two values in. Your code reads them from here, so the key is never written inside your code.",
      file: { name: ".env", code: envCode },
      warn: KEY_WARNING,
    },
    {
      title: "Try it: read your products",
      text: "Create a file called get-records.mjs and paste this in. It uses the package to fetch the entries of your products collection and prints them. Every function below works the same way: copy the file, run it, read the output.",
      file: { name: "get-records.mjs", code: getRecordsCode },
    },
    {
      title: "Run it",
      text: "Run the file. The --env-file part tells Node to read your .env file.",
      cmd: "node --env-file=.env get-records.mjs",
      output: OUTPUTS["get-records"],
      check: "You see your own products listed like the example above. If you see “Invalid API key”, check the key starts with cms_live_.",
    },
  ],
  setup: {
    title: "Set it up once, at the top of your code",
    lang: "JavaScript",
    text: `import { BuildFree } from "buildfree";
// Older style (CommonJS) works too:
// const { BuildFree } = require("buildfree");

const buildfree = new BuildFree({
  apiKey: process.env.BUILDFREE_API_KEY, // starts with cms_live_
});
const projectSlug = process.env.BUILDFREE_PROJECT; // e.g. "sweet-crumbs-website"`,
  },
  table: [
    ["getRecords()", "Every entry of a collection", "Show a product list, blog posts, team members"],
    ["getRecord()", "One entry, by its recordId", "A single product page"],
    ["getForm()", "A form's definition (its fields)", "Build a form that matches BuildFree"],
    ["submitForm()", "Send a form, with or without files", "Contact, booking, application forms"],
    ["createOrder()", "Start a Razorpay payment", "Take money for an order"],
  ],
  // One complete, copy-and-run file per function. Each prints readable output to the console.
  // The files live in /snippets/node and were run against the real package; the output shown is what they printed.
  methods: [
    {
      group: "Reading your content",
      title: "getRecord — one entry",
      plain: "Shows ONE product. It takes the first entry of your collection for you, so there is no id to copy. Use getRecord for a single product page.",
      file: "get-record.mjs",
      code: getRecordCode,
      output: OUTPUTS["get-record"],
    },
    {
      group: "Forms",
      title: "getForm — see a form and its fields",
      plain: "Shows a form you built in BuildFree: its name and the fields it expects. Use it to build a page form that always matches BuildFree.",
      file: "get-form.mjs",
      code: getFormCode,
      output: OUTPUTS["get-form"],
      note: "Your output shows your own form. The first part is the full answer from BuildFree; the last part is a short plain list of the fields.",
    },
    {
      title: "submitForm — send a form",
      plain: "Sends a test message through your contact form. Each key in data must match a field name in the form. BuildFree answers with a submissionId — the ticket number of that message.",
      file: "submit-form.mjs",
      code: submitFormCode,
      output: OUTPUTS["submit-form"],
      warn: "This sends a real test message. Open your project → Forms → contact-form → Submissions to see it, and delete it afterwards.",
    },
    {
      title: "submitForm with a file — resume, photo, brochure",
      plain: "Same as above, plus a files list for upload fields. This script makes a tiny sample file for you, so there is nothing to download. fieldname is the file field's name in your form.",
      file: "upload-file.mjs",
      code: uploadFileCode,
      output: OUTPUTS["upload-file"],
      warn: "The package's own README shows { fieldname, path: \"./resume.pdf\" }, but version 1.0.10 does not accept path — it throws “File is required for field”. Use file, as in this script.",
    },
    {
      group: "Payments",
      title: "createOrder — the whole payment process",
      plain: "The complete flow in one file: pick a product, send your contact form, then ask BuildFree to create the Razorpay payment. The amount is in paise (₹1 = 100 paise), as a whole number. The last step happens in the customer's browser — see “Take payments on your website”.",
      file: "create-order.mjs",
      code: createOrderCode,
      output: OUTPUTS["create-order"],
      warn: "This saves a real test order and creates a real payment order. Connect Razorpay in your project's Payments tab first, and use Razorpay TEST keys while you try it.",
    },
  ],
  notes: [
    "In a web page the API key becomes visible to visitors. That is fine for showing content and receiving forms — use a key made only for that website, and never your Razorpay secret. For a hidden key, use Next.js, WordPress, or the optional server in step 8.",
    "Your website's address must be allowed by BuildFree. If a browser shows a CORS error and the package says “Could not connect to CMS API”, BuildFree is not allowing that address yet.",
    "Your project needs a verified, connected Razorpay account before createOrder() will work (Payments tab).",
    "Collections and forms must be published before the package can read them.",
  ],
};

// ---------- Step: put it on your website ----------

// The React starter kit
export const KIT_STEPS = [
  NODE_STEP,
  {
    title: "Download the starter kit",
    text: "Click the download button above. Unzip it (right-click → Extract All). You will get a folder called my-buildfree-site.",
  },
  TERMINAL_STEP,
  {
    title: "Download the packages",
    text: "This downloads everything the website needs, including the buildfree package. It takes about a minute. Run it once.",
    cmd: "npm install",
    check: "When it finishes you will see a node_modules folder appear. Warnings in yellow are fine.",
  },
  {
    title: "Add your API key and project",
    text: "In the folder, rename .env.example to .env (exactly “.env”). Open it with Notepad (or any text editor) and replace the two example values with your own. Save.",
    file: { name: ".env", code: envCode },
    warn: KEY_WARNING,
  },
  {
    title: "Start your website",
    text: "Run this, then open the address it shows — usually http://localhost:5173 — in your browser.",
    cmd: "npm run dev",
    check: "You should see “My Shop” with your products from BuildFree and a contact form. Add a new entry in BuildFree, refresh — it appears!",
  },
  {
    title: "Put it online (free)",
    text: "Create a free account at vercel.com. Back in the terminal, press Ctrl + C to stop the website, then run the command below and press Enter to accept each question.",
    cmd: "npx vercel",
    check: "In the Vercel website open your new project → Settings → Environment Variables. Add VITE_BUILDFREE_API_KEY and VITE_BUILDFREE_PROJECT with the same values as your .env. Then run “npx vercel --prod”. Vercel gives you your live web address.",
  },
];

// The same kit, file by file, for people who want to understand or add it to an existing site
export const FILES = [
  {
    name: "src/buildfree.js",
    title: "Creates the BuildFree client",
    plain: "The one place that creates the client, using your API key and project from the .env file. Every other file imports it.",
    code: buildfreeJsCode,
  },
  {
    name: "src/Products.jsx",
    title: "Shows your products",
    plain: "Calls getRecords() for the products collection and draws a card for each entry: photo, name, price and a Buy button.",
    code: productsCode,
  },
  {
    name: "src/ContactForm.jsx",
    title: "Sends the contact form",
    plain: "Calls submitForm(). Each box's name (name, email, occasion, message) must match a field key in your BuildFree form. Messages appear under Submissions.",
    code: contactCode,
  },
  {
    name: "src/BuyButton.jsx",
    title: "Takes a payment",
    plain: "Asks for delivery details, saves the order with submitForm(), creates the payment with createOrder(), then opens Razorpay.",
    code: buyCode,
  },
  {
    name: "src/App.jsx",
    title: "Puts the page together",
    plain: "The page itself: a heading, the products and the contact form. Change the words here.",
    code: appCode,
  },
];

// Changing names to match your own BuildFree project
export const CUSTOMISE = [
  ["Your collection is not called products", "In src/Products.jsx change collectionSlug: 'products'."],
  ["Your fields have other names", "In src/Products.jsx, p.data.name / p.data.price must match your field names exactly (same spelling, same capitals)."],
  ["Your form is not called contact-form", "In src/ContactForm.jsx change formSlug: 'contact-form', and give each input the same name as its BuildFree field."],
  ["Your order form is not called order-form", "In src/BuyButton.jsx change formSlug: 'order-form' and the keys inside data."],
  ["Your shop name", "In src/App.jsx and the name: line in src/BuyButton.jsx."],
];

// The same three moves on every kind of website (shown at the top of the integration step)
export const HOW_IT_FITS = {
  title: "The same three moves on every website",
  intro: "However you build your site, you use the package straight from your own code. There is no server to create.",
  moves: [
    ["1 · Install", "npm install buildfree"],
    ["2 · Create the client", "new BuildFree({ apiKey })"],
    ["3 · Ask for content", "buildfree.getRecords({ … })"],
  ],
  where: [
    ["HTML", "One import line loads the package from the web. Nothing to install."],
    ["React", "Used directly in your components. The starter kit shows how."],
    ["Next.js", "Used in your page and your route, on the server side of Next.js."],
    ["Angular", "Used directly in a service."],
    ["WordPress", "WordPress runs PHP, so it cannot use an npm package. The snippet calls the same BuildFree service from PHP."],
  ],
  note: "On HTML, React and Angular sites the API key becomes part of your website, so visitors can see it. That is fine for showing content and receiving forms — just make a key used only for that website, and never use your Razorpay secret. Next.js and WordPress keep the key on the server.",
};

const READY = {
  title: "Have these things ready",
  text: "From the steps above: (1) your API key, which starts with cms_live_, (2) your project slug, and (3) a published collection called products with a few entries, plus a published form called contact-form.",
};

const KEY_VISIBLE_WARNING =
  "On this kind of website the API key is part of your page, so visitors can see it. Make a key just for this website (name it “Website key”), switch it off in BuildFree if it is ever misused, and never use your Razorpay secret here.";

const FULL_PLATFORMS = [
  {
    id: "html",
    label: "HTML website",
    icon: "html",
    who: "For a simple website made of an HTML page. One import line loads the package from the web — there is nothing to install and no server to create.",
    level: "Simplest · one file",
    demo: "integrateHtml",
    steps: [
      READY,
      {
        title: "Create the page file",
        text: "Open Notepad (Windows) or TextEdit (Mac: Format → Make Plain Text). Create a new file and save it as index.html. The name must end in .html.",
      },
      {
        title: "Paste the code",
        text: "Click Copy below and paste everything into your file. This one file loads the package, shows your products and has a working contact form.",
        file: { name: "index.html", code: htmlCode },
      },
      {
        title: "Put in your API key and project",
        text: "Near the bottom, find “1. PASTE YOUR TWO VALUES HERE”. Replace the example key and the example project slug with your own. Keep the quote marks. Save the file.",
        warn: KEY_VISIBLE_WARNING,
      },
      {
        title: "Open it",
        text: "Double-click index.html. It opens in your browser.",
        check: "You see “My Shop” with your products. Add a new entry in BuildFree and refresh the page — it appears. Send a test message with the form and look under Submissions in BuildFree.",
      },
      {
        title: "Put it online",
        text: "Upload index.html to any web host. A free and very easy one is Netlify Drop: open app.netlify.com/drop and drag your folder onto the page. You get a live web address in seconds.",
      },
    ],
  },
  {
    id: "react",
    label: "React",
    icon: "react",
    who: "For React websites (Vite). The starter kit is a complete React shop — products, contact form and payments — with the buildfree package already used in its components.",
    level: "Ready-made shop · no server",
    demo: "integrateReact",
    steps: KIT_STEPS,
    showKit: true,
  },
  {
    id: "nextjs",
    label: "Next.js",
    icon: "nextjs",
    who: "For Next.js 15 or newer (App Router). The package runs right inside your page and your route, so you do not need a separate server.",
    level: "Key stays hidden · no extra server",
    demo: "integrateNext",
    steps: [
      READY,
      NODE_STEP,
      {
        title: "Create a Next.js project (skip if you already have one)",
        text: "In a terminal, run the command below. The extra words choose plain JavaScript and the simplest setup, so no questions are asked.",
        cmd: "npx create-next-app@latest my-shop --js --app --no-tailwind --no-eslint --no-src-dir --yes",
        check: "A folder called my-shop appears. Open a terminal inside it (or run “cd my-shop”).",
      },
      {
        title: "Install the BuildFree package",
        text: "Inside my-shop, run this.",
        cmd: "npm install buildfree",
        check: "It ends with a line like “added … packages”.",
      },
      {
        title: "Add your API key and project",
        text: "Create a file called .env.local in my-shop (next to package.json) and paste this in, with your own values. Next.js reads this file by itself — there is nothing to configure.",
        file: {
          name: ".env.local",
          code: "BUILDFREE_API_KEY=cms_live_paste-your-api-key-here\nBUILDFREE_PROJECT=your-project-slug\n",
        },
        warn: KEY_WARNING.replace(".env file", ".env.local file"),
      },
      {
        title: "Create the BuildFree client",
        text: "Create a folder called lib in my-shop, and inside it a file called buildfree.js. This is the one place that creates the client. It runs only on the server.",
        file: { name: "lib/buildfree.js", code: nextLibCode },
      },
      {
        title: "Show your products on the home page",
        text: "Open app/page.js and replace everything in it with this. The page runs on the server, so it uses getRecords() directly — no web request from the browser, and no key in the page.",
        file: { name: "app/page.js", code: nextPageCode },
      },
      {
        title: "Create the contact form",
        text: "Create app/ContactForm.js and paste this in. It is the only part that runs in the browser, and it talks to your own route, never to BuildFree.",
        file: { name: "app/ContactForm.js", code: nextFormCode },
      },
      {
        title: "Create the route that sends the form",
        text: "Create the folders app/api/contact, and inside them a file called route.js. It uses submitForm() from the package. Each key in data must match a field name in your BuildFree form.",
        file: { name: "app/api/contact/route.js", code: nextRouteCode },
      },
      {
        title: "Run it",
        text: "Start your site, then open http://localhost:3000 in your browser.",
        cmd: "npm run dev",
        check: "You see “My Shop” with your products and a contact form. Add a new entry in BuildFree and refresh — it appears. Send a test message and look under Submissions in BuildFree.",
      },
      {
        title: "Put it online",
        text: "Vercel (made by the Next.js team) is the easiest host. Run the command below and press Enter to accept each question. Then in Vercel open your project → Settings → Environment Variables and add BUILDFREE_API_KEY and BUILDFREE_PROJECT with the same values as your .env.local, and run “npx vercel --prod”.",
        cmd: "npx vercel",
      },
    ],
  },
  {
    id: "angular",
    label: "Angular",
    icon: "angular",
    who: "For Angular 17 or newer. You add one service and two small components that use the package directly.",
    level: "Needs Node.js and the Angular CLI",
    demo: "integrateAngular",
    steps: [
      READY,
      NODE_STEP,
      {
        title: "Create an Angular project (skip if you already have one)",
        text: "In a terminal, run the command below. Press Enter to accept the default answers. If it asks about SSR or SSG, choose No.",
        cmd: "npx @angular/cli new my-shop",
        check: "A folder called my-shop appears. Run “cd my-shop” to go inside. If it says your Node.js is too old, install the newest LTS version from nodejs.org and try again.",
      },
      {
        title: "Install the BuildFree package",
        text: "Inside my-shop, run this.",
        cmd: "npm install buildfree",
        check: "It ends with a line like “added … packages”.",
      },
      {
        title: "Create the BuildFree service",
        text: "Create src/app/buildfree.service.ts and paste this in. Then replace the example key and project slug at the top with your own. This service is the one place that uses the package.",
        file: { name: "src/app/buildfree.service.ts", code: ngServiceCode },
        warn: KEY_VISIBLE_WARNING,
      },
      {
        title: "Create the products component",
        text: "Create src/app/products.component.ts and paste this in. It lists your products collection as cards.",
        file: { name: "src/app/products.component.ts", code: ngProductsCode },
      },
      {
        title: "Create the contact form component",
        text: "Create src/app/contact.component.ts and paste this in. Its input names (name, email, message) must match the field keys of your BuildFree form.",
        file: { name: "src/app/contact.component.ts", code: ngContactCode },
      },
      {
        title: "Show them on your page",
        text: "Open your main component (src/app/app.ts, or app.component.ts in older versions). Add the two imports, add both names to imports: [...], and put the two tags in the template.",
        file: { name: "src/app/app.ts", code: ngAppCode },
      },
      {
        title: "Run it",
        text: "Start your site, then open http://localhost:4200 in your browser.",
        cmd: "npm start",
        check: "You see “My Shop” with your products and a contact form. A yellow note saying “buildfree is not ESM” while it builds is fine. Add a new entry in BuildFree and refresh — it appears.",
      },
    ],
  },
  {
    id: "wordpress",
    label: "WordPress",
    icon: "wordpress",
    who: "For any WordPress website. WordPress runs PHP, and the buildfree package is JavaScript — so this snippet calls the same BuildFree service the package uses. No theme editing.",
    level: "Key stays on your server · safe",
    demo: "integrateWordpress",
    steps: [
      READY,
      {
        title: "Install the free “Code Snippets” plugin",
        text: "In your WordPress admin, go to Plugins → Add New Plugin. Search for Code Snippets, click Install Now, then Activate.",
        check: "A new “Snippets” item appears in the left menu.",
      },
      {
        title: "Add a new snippet",
        text: "Go to Snippets → Add New. Give it the title “BuildFree”. Paste the code below into the code box. Don't add a <?php line — the plugin does that.",
        file: { name: "BuildFree snippet (PHP)", code: wpCode },
      },
      {
        title: "Put in your API key and project",
        text: "At the top of the snippet replace the example key (cms_live_…) and project slug with your own. Keep the quote marks. This code runs on your WordPress server, so visitors can never see your key.",
      },
      {
        title: "Switch it on",
        text: "Choose “Run snippet everywhere” and click Save Changes and Activate.",
      },
      {
        title: "Show your products on a page",
        text: "Go to Pages → Add New (or open an existing page). Add a Shortcode block and type the line below. Add a second block with the contact-form shortcode if you want the form. Click Publish.",
        cmd: "[buildfree_products]",
        check: "Open the page. You see your products. For the form, type [buildfree_contact_form] in another Shortcode block.",
      },
      {
        title: "Good to know",
        text: "Products are remembered for 5 minutes to keep your site fast, so a new entry can take up to 5 minutes to show. To show a different collection use [buildfree_products collection=\"your-collection-name\"].",
      },
    ],
  },
];

// ---------- The short version of every tab: paste, run, read the console ----------

const READY_MIN = {
  title: "Have these three things ready",
  text: "From the steps above: (1) your API key, which starts with cms_live_, (2) your project slug, and (3) your collection slug. The collection must be published and have a few entries.",
};

const PUT_IN_VALUES = {
  title: "Type your key, project slug and collection slug",
  text: "In the code, replace cms_live_paste-your-api-key-here with your API key, your-project-slug with your project slug, and products with your collection slug. Keep the quote marks. Save the file.",
};

const OPEN_CONSOLE_CHECK =
  "You see your result. Click the little arrow ▶ to open it: data is your list of products. If you see a red error instead, read it: “Invalid API key” means the key is wrong; “Not found” means the project slug or collection slug is wrong.";

const MINIMAL = {
  html: {
    who: "For a simple website made of an HTML page. Paste about 15 lines, open the page, and your products appear in the browser console.",
    level: "Simplest · one file · nothing to install",
    demo: "consoleHtml",
    skip: 2,
    moreTitle: "Next: show your products on the page, with a contact form",
    moreIntro: "Same package, a little more code: a card for each product and a working contact form. Replace your index.html with the fuller page below.",
    steps: [
      READY_MIN,
      {
        title: "Create the page file",
        text: "Open Notepad (Windows) or TextEdit (Mac: Format → Make Plain Text). Create a new file and save it as index.html. The name must end in .html.",
      },
      {
        title: "Paste the code",
        text: "Click Copy below and paste everything into your file.",
        file: { name: "index.html", code: minHtmlCode },
      },
      { ...PUT_IN_VALUES, warn: KEY_VISIBLE_WARNING },
      {
        title: "Open it and look at the console",
        text: "Double-click index.html. It opens in your browser. Press F12 (or right-click the page → Inspect) and click the Console tab.",
        output: OUTPUTS["console-browser"],
        check: OPEN_CONSOLE_CHECK,
      },
    ],
  },
  react: {
    who: "For React websites made with Vite. Replace one file, run the site, and your products appear in the browser console.",
    level: "Short · one file",
    demo: "consoleReact",
    skip: 1,
    moreTitle: "Next: a ready-made shop (products, contact form and payments)",
    moreIntro: "Want more than the console? Download the starter kit: a small shop that lists your products, sends a contact form and takes payments.",
    steps: [
      READY_MIN,
      NODE_STEP,
      {
        title: "Create a React app (skip if you already have one)",
        text: "Run this in a terminal. It makes a folder called my-shop with a React app inside.",
        cmd: "npm create vite@latest my-shop -- --template react --no-interactive",
        check: "A folder called my-shop appears. Open a terminal inside it (or run “cd my-shop”).",
      },
      {
        title: "Install the BuildFree package",
        text: "Inside my-shop, run this. It also installs everything else the app needs.",
        cmd: "npm install buildfree",
        check: "It ends with a line like “added … packages”.",
      },
      {
        title: "Replace src/App.jsx",
        text: "Open src/App.jsx, delete everything in it, and paste this in.",
        file: { name: "src/App.jsx", code: minReactCode },
      },
      { ...PUT_IN_VALUES, warn: KEY_VISIBLE_WARNING },
      {
        title: "Run it and look at the console",
        text: "Start your site, open the address it shows (usually http://localhost:5173), press F12 and click the Console tab.",
        cmd: "npm run dev",
        output: OUTPUTS["console-browser"],
        check: `${OPEN_CONSOLE_CHECK} While you are building, React shows the result twice — that is normal.`,
      },
    ],
  },
  nextjs: {
    who: "For Next.js 15 or newer (App Router). Replace one file and your products are printed in the terminal. The code runs on the server, so your key stays hidden.",
    level: "Short · one file · key stays hidden",
    demo: "consoleNext",
    skip: 4,
    moreTitle: "Next: products on the page, a contact form, and a key kept in .env.local",
    moreIntro: "This version keeps the key in a .env.local file, draws a card for each product and has a working contact form.",
    steps: [
      READY_MIN,
      NODE_STEP,
      {
        title: "Create a Next.js project (skip if you already have one)",
        text: "In a terminal, run the command below. The extra words choose plain JavaScript and the simplest setup, so no questions are asked.",
        cmd: "npx create-next-app@latest my-shop --js --app --no-tailwind --no-eslint --no-src-dir --yes",
        check: "A folder called my-shop appears. Open a terminal inside it (or run “cd my-shop”).",
      },
      {
        title: "Install the BuildFree package",
        text: "Inside my-shop, run this.",
        cmd: "npm install buildfree",
        check: "It ends with a line like “added … packages”.",
      },
      {
        title: "Replace app/page.js",
        text: "Open app/page.js, delete everything in it, and paste this in.",
        file: { name: "app/page.js", code: minNextCode },
      },
      PUT_IN_VALUES,
      {
        title: "Run it and look at the terminal",
        text: "Start your site, then open http://localhost:3000 in your browser once. Now look at the terminal where you ran the command.",
        cmd: "npm run dev",
        output: OUTPUTS["console-next"],
        check: "Your result is printed in the terminal. data is your list of products. If you see a red error instead, read it: “Invalid API key” means the key is wrong; “Not found” means the project slug or collection slug is wrong.",
      },
    ],
  },
  angular: {
    who: "For Angular 20 or newer. Replace one file, run the site, and your products appear in the browser console.",
    level: "Short · one file · needs the Angular CLI",
    demo: "consoleAngular",
    skip: 4,
    moreTitle: "Next: products on the page and a contact form",
    moreIntro: "A service and two small components that use the package, with a card for each product and a working contact form.",
    steps: [
      READY_MIN,
      NODE_STEP,
      {
        title: "Create an Angular project (skip if you already have one)",
        text: "In a terminal, run the command below. Press Enter to accept the default answers. If it asks about SSR or SSG, choose No.",
        cmd: "npx @angular/cli new my-shop",
        check: "A folder called my-shop appears. Open a terminal inside it (or run “cd my-shop”). If it says your Node.js is too old, install the newest LTS version from nodejs.org and try again.",
      },
      {
        title: "Install the BuildFree package",
        text: "Inside my-shop, run this.",
        cmd: "npm install buildfree",
        check: "It ends with a line like “added … packages”.",
      },
      {
        title: "Replace src/app/app.ts",
        text: "Open src/app/app.ts, delete everything in it, and paste this in. (On Angular 19 or older the file is src/app/app.component.ts and the class is called AppComponent.)",
        file: { name: "src/app/app.ts", code: minAngularCode },
      },
      { ...PUT_IN_VALUES, warn: KEY_VISIBLE_WARNING },
      {
        title: "Run it and look at the console",
        text: "Start your site, open http://localhost:4200, press F12 and click the Console tab.",
        cmd: "npm start",
        output: OUTPUTS["console-browser"],
        check: `${OPEN_CONSOLE_CHECK} A yellow note saying “buildfree is not ESM” while it builds is fine.`,
      },
    ],
  },
  wordpress: {
    who: "For any WordPress website. Add one Custom HTML block to a page, open the page, and your products appear in the browser console. No plugin needed.",
    level: "Short · one block · no plugin",
    demo: "consoleWordpress",
    skip: 1,
    moreTitle: "Next: show products on the page with PHP (key stays hidden)",
    moreIntro: "WordPress runs PHP, and the buildfree package is JavaScript, so this version calls the same BuildFree service from PHP. It uses the free Code Snippets plugin and two shortcodes.",
    steps: [
      READY_MIN,
      {
        title: "Open a page for editing",
        text: "In your WordPress admin go to Pages → Add New Page (or open any page you can test on).",
      },
      {
        title: "Add a Custom HTML block",
        text: "Click the + button, search for Custom HTML and click it. A box appears for your code.",
      },
      {
        title: "Paste the code",
        text: "Paste this into the Custom HTML box.",
        file: { name: "Custom HTML block", code: minWpCode },
      },
      { ...PUT_IN_VALUES, warn: KEY_VISIBLE_WARNING },
      {
        title: "Preview the page and look at the console",
        text: "Click Preview (or Publish) and open the page. Press F12 and click the Console tab.",
        output: OUTPUTS["console-browser"],
        check: `${OPEN_CONSOLE_CHECK} If nothing is printed, your WordPress account may not be allowed to add scripts — ask the site Administrator.`,
      },
    ],
  },
};

// The three form scenarios. Each one replaces the code you pasted in the first part.
const formScenarios = (id) => [
  {
    id: "get-form",
    title: "Get a form",
    plain: "Prints your form: its name and the fields it expects. Nothing is sent or changed.",
    output: OUTPUTS["forms-get"],
  },
  {
    id: "submit-form",
    title: "Submit a form",
    plain: "Click the button and a test message is sent through your contact form. The keys in data (name, email, message) must match your form's field names.",
    warn: "This sends a real test message. Find it in BuildFree → your project → Forms → contact-form → Submissions, and delete it afterwards.",
    output: OUTPUTS["forms-submit"],
  },
  {
    id: "submit-image",
    title: "Submit a form with an image",
    plain: "Choose an image: it is shown on the page and sent to BuildFree. Your form (here called photo-form) needs a field named photo of type Image.",
    warn: "This sends a real test submission with your image. Delete it from Submissions afterwards.",
    output: OUTPUTS["forms-image"],
  },
].map((x) => ({
  ...x,
  file: WHERE[id],
  code: FORM_FILES[`../../snippets/forms/${id}/${x.id}.${FORM_EXT[id]}`],
}));

// Every tab shows the short version first, and the fuller version under "Next"
export const PLATFORMS = FULL_PLATFORMS.map((p) => {
  const m = MINIMAL[p.id];
  return {
    ...p,
    who: m.who,
    level: m.level,
    demo: m.demo,
    steps: m.steps,
    scenarios: formScenarios(p.id),
    more: { video: p.demo, title: m.moreTitle, intro: m.moreIntro, steps: p.steps.slice(m.skip) },
  };
});

// Optional: keep the API key hidden by putting the package on a small server of your own
export const ADVANCED = {
  title: "Advanced (optional): keep your API key hidden",
  intro:
    "The steps above use the package straight from your page, so the API key is part of your website. If you want the key to stay hidden — for example for a shop where the price must be checked on a server — put the package on a small server instead. Your page then asks your server, and the server asks BuildFree. This always works, including when BuildFree blocks browser requests from your website's address.",
  steps: [
    NODE_STEP,
    {
      title: "Make your folder",
      text: "Create a folder called my-shop. Inside it, create a folder called public. Then open my-shop in a terminal and prepare it:",
      cmd: "npm init -y",
      check: "A file called package.json appears in my-shop.",
    },
    {
      title: "Install the BuildFree package",
      text: "express is a tiny helper that runs your server. buildfree is the official BuildFree package.",
      cmd: "npm install express buildfree",
    },
    {
      title: "Add your API key and project",
      text: "Create a file called .env in my-shop and paste this in, with your own values. This file stays on your computer or your host — it is never sent to visitors.",
      file: { name: ".env", code: SERVER_ENV },
      warn: KEY_WARNING,
    },
    {
      title: "Create the server file",
      text: "Create a file called server.mjs in my-shop and paste this in. Your page never talks to BuildFree directly: it talks to this server, and the server uses the buildfree package.",
      file: { name: "server.mjs", code: serverCode },
    },
    {
      title: "Create your web page",
      text: "Create a file called index.html inside the public folder and paste this in. It asks your server for products and sends the contact form. There is no key in it.",
      file: { name: "public/index.html", code: serverPageCode },
    },
    {
      title: "Start your server",
      text: "Run this. The --env-file part tells Node to read your .env file.",
      cmd: "node --env-file=.env server.mjs",
      output: OUTPUTS["server-start"],
      check: "You see the “Your site is running” line. Leave this terminal open.",
    },
    {
      title: "Check that it can read BuildFree",
      text: "Open http://localhost:3000/api/products in your browser. Your server asks BuildFree through the package and shows the answer.",
      output: OUTPUTS["api-products"],
      check: "You see your own products as data, like the example. Then open http://localhost:3000 to see your page.",
    },
    {
      title: "Put it online",
      text: "Use any host that can run Node.js, such as Render or Railway. Upload the folder (without node_modules and .env), add BUILDFREE_API_KEY and BUILDFREE_PROJECT in the host's Environment Variables settings, and set the start command to: node server.mjs",
    },
  ],
};


// ---------- AI tools ----------

export const AI_TOOLS = [
  ["AI chat", "Claude, ChatGPT, Gemini", "You copy code from the chat into your files. Good for small changes and explanations."],
  ["AI that works in your folder", "Claude Code, Cursor, GitHub Copilot, Windsurf", "It opens your project, writes the files and runs commands for you. Best for building a whole site."],
  ["AI website builders", "Lovable, Bolt, v0, Replit", "Builds a full site from a description in the browser. Ask it to use the buildfree package in server code, never to put the key in the page."],
];

export const AI_STEPS = [
  {
    title: "Download the AI instructions file",
    text: "BUILDFREE.md explains the buildfree package to the AI: every method, how payments work and the safety rules. Put it in your project folder (or attach it in the chat).",
  },
  {
    title: "Fill in the bottom of the file",
    text: "Open BUILDFREE.md in Notepad and write your project slug, collection names, field names and form names at the bottom (look them up in your BuildFree dashboard). Do NOT write your API key there.",
  },
  {
    title: "Put your key in .env yourself",
    text: "Create the .env file and paste your API key and project slug into it with Notepad. The AI only needs to know the file exists — it never needs to see the key.",
  },
  {
    title: "Copy a prompt below and paste it into your AI tool",
    text: "Change the words in [square brackets] to match your project. Send one prompt at a time and check the result before the next one.",
  },
  {
    title: "Test it",
    text: "Run the site and open it. If something is wrong, use the “Fix an error” prompt and paste the exact error message.",
  },
];

export const PROMPTS = [
  {
    title: "Build me a new website",
    when: "Starting from nothing",
    text: `Read BUILDFREE.md first and follow its rules.

Create a new website with React and Vite in this folder for my business, [your business name], that sells [what you sell].

- Use the official "buildfree" npm package (npm install buildfree) directly in the code. Read my key and project from environment variables (VITE_BUILDFREE_API_KEY and VITE_BUILDFREE_PROJECT in .env); do not create a server.
- Show all entries of my BuildFree collection "[products]" as cards with photo, name and price.
- Add a contact form that sends my BuildFree form "[contact-form]".
- Create the BuildFree client once in src/buildfree.js.
- Make it look [warm and friendly / modern and minimal] and work well on phones.

My .env file already exists. Do not ask me for the key. When you are done, tell me in simple words how to start the site.`,
  },
  {
    title: "Add BuildFree to my existing website",
    when: "You already have a site",
    text: `Read BUILDFREE.md first and follow its rules.

Connect my existing website to BuildFree using the "buildfree" npm package:
- On the page [Shop / Home / Menu], replace the hard-coded items with the entries of my collection "[products]" (buildfree.getRecords).
- Fields are: [name (Text), price (Number), photo (Image)].
- Create the client once in its own file, reading the key from an environment variable. Use the package directly; do not add a server unless this project already has one.

Explain each file you change in one simple sentence.`,
  },
  {
    title: "Add online payments",
    when: "Razorpay is connected in BuildFree",
    text: `Read BUILDFREE.md first and follow the payment flow exactly.

Add a "Buy now" button to each product:
1. Ask the customer for name, email, phone and delivery address.
2. Read the price with buildfree.getRecords, send my form with buildfree.submitForm to "[contact-form]" (fields: [name, email, message]) and then call buildfree.createOrder({ recordId, submissionId, amount }) with the amount in paise.
3. Open Razorpay Checkout with the returned keyId and razorpayOrderId, prefill the customer details and add notes.submissionId.
4. After payment show "Thank you! Your payment is being confirmed."`,
  },
  {
    title: "Add a booking / feedback form",
    when: "Any new form",
    text: `Read BUILDFREE.md first.

Add a [booking] form to the [Contact] page that sends my BuildFree form "[booking-form]" with buildfree.submitForm.
Fields (use these keys exactly): [name (Text), phone (Phone), date (Date), guests (Number), notes (Textarea)].
Show "Sending…" while it sends, a thank-you message when it works, and the error message if it fails.`,
  },
  {
    title: "Fix an error",
    when: "Something does not work",
    text: `Read BUILDFREE.md first.

My website is not working. This is what I did: [I ran npm run dev and opened the Shop page].
This is what I expected: [to see my products].
This is what happened instead: [a blank page / "Not found" / an error].

Here is the exact error message from the terminal or the browser:
[paste the error here — but remove any API key if you see one]

Please find the cause, fix it, and explain in simple words what was wrong.`,
  },
  {
    title: "Explain this to me",
    when: "You want to understand",
    text: `Explain to me, like I am not a programmer, what each file in this project does and how my products get from BuildFree onto the page through the buildfree package. Use short sentences and a simple example.`,
  },
];

export const AI_RULES = {
  do: [
    "Give the AI the BUILDFREE.md file and your exact collection, field and form names.",
    "Ask for one thing at a time, then test it before asking for the next.",
    "Paste the exact error message when something breaks.",
    "Ask the AI to explain what it changed in simple words.",
  ],
  dont: [
    "Never paste your API key (cms_live_…), Razorpay Key Secret or .env file into an AI chat.",
    "Remember that a key placed in a web page can be seen by visitors: use a key made only for that website.",
    "Never use your Razorpay Key Secret in website code, and treat any key placed in a web page as public.",
    "Don't publish the site until you have tested it on your own computer first.",
  ],
};

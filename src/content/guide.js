// All the words on the help page live here, so they can be changed without
// touching the layout. Each section can have:
//   intro    – one or two plain sentences
//   steps    – what to click, in order
//   example  – a real-life example (title + rows of [label, value])
//   code     – a code snippet for the web developer
//   tip / warn – a helpful note or a warning
//   demo     – which demo video to show (a key from demos.jsx)

export const WORDS = [
  ["Project", "One website or app. Example: “Sweet Crumbs Website”."],
  ["Collection", "A list of similar things inside a project, like Products, Blog Posts or Team Members."],
  ["Field", "One detail every item in the list has — like name, price or photo."],
  ["Entry", "One item in a collection. Example: “Chocolate Truffle Cake, ₹450”."],
  ["Publish", "Switches something on so your website can use it. Unpublished = hidden draft."],
  ["API key", "A secret password your website uses to read your content from BuildFree. It starts with cms_live_."],
  ["buildfree package", "The official ready-made tool (on npm) that lets your website talk to BuildFree with one short command."],
  ["Form", "A form on your website (contact, booking, feedback). Messages are saved in BuildFree."],
  ["Submission", "One message someone sent through your form."],
];

export const SECTIONS = [
  {
    id: "account",
    title: "Sign in and create your project",
    intro: "Two small things, one time only. After this you are ready to add your content.",
    quick: [
      ["Sign in", "Click the big button above and sign in."],
      ["Make a project", "Click “Projects”, then “New project”. Type a name for your website."],
      ["Click “Create project”", "That's it. Open it — everything for your website lives in here."],
    ],
    example: "Sweet Crumbs Website",
    cta: ["login"],
    demo: "project",
  },
  {
    id: "collection",
    title: "Create a collection (your content list)",
    intro:
      "A collection is like a table in a notebook. You decide the columns (fields) once, then fill in as many rows (entries) as you like.",
    steps: [
      "Open your project and click the “Collections” tab.",
      "Click “New collection” and type a name, e.g. Products.",
      "Click “Add field” for each detail. Type a field name and pick its type.",
      "Tick “Required” for details that must always be filled in.",
      "Click “Create collection”.",
      "Open the collection and click “Publish”.",
    ],
    fieldTypes: [
      ["Text", "Short words — a name or title", "Chocolate Truffle Cake"],
      ["Number", "Prices, quantities, ages", "450"],
      ["Boolean", "A Yes / No tick box", "In stock: Yes"],
      ["Rich Text", "Long text with bold, lists, links", "A product description"],
      ["Image", "A photo or picture", "cake.jpg"],
      ["File", "Any file — a PDF menu, a brochure", "menu.pdf"],
      ["Date", "A calendar date", "2026-12-25"],
      ["JSON", "For developers: structured data", '{ "sizes": ["1kg", "2kg"] }'],
    ],
    example: {
      title: "Example: a “Products” collection for a bakery",
      rows: [
        ["name", "Text · Required"],
        ["price", "Number · Required"],
        ["photo", "Image"],
        ["in_stock", "Boolean"],
      ],
    },
    more: [
      ["Blog", "title (Text), cover (Image), body (Rich Text), published_on (Date)"],
      ["Team members", "name (Text), role (Text), photo (Image)"],
      ["Events", "event_name (Text), date (Date), venue (Text), free_entry (Boolean)"],
    ],
    warn: "The “Publish” button stays grey until the collection has at least one field. Your website can only read published collections.",
    demo: "collection",
  },
  {
    id: "entry",
    title: "Add entries (fill in your content)",
    intro: "Entries are the actual things your visitors will see — each product, post or event.",
    steps: [
      "Open the collection (it must be Published).",
      "Click “New entry”.",
      "Fill in each field. Fields marked * are required.",
      "Click “Save entry”. Repeat for each item.",
      "To change or delete an entry later, use the pencil or bin icon on its row.",
    ],
    example: {
      title: "Example entries",
      rows: [
        ["Chocolate Truffle Cake", "price 450 · photo truffle.jpg · in stock ✓"],
        ["Butter Cookies (box)", "price 180 · photo cookies.jpg · in stock ✓"],
      ],
    },
    tip: "Type numbers without symbols: 450, not ₹450. Your website adds the ₹ sign.",
    demo: "entry",
  },
  {
    id: "apikey",
    title: "Create an API key",
    intro:
      "Your website needs a key to read your content — like a secret password between BuildFree and your site.",
    steps: [
      "Open your project and click the “API Keys” tab.",
      "Click “New API key” and give it a name, e.g. Website key.",
      "Click “Create”.",
      "Click “Copy” and save the key somewhere safe. It starts with cms_live_.",
      "Click “I've saved it”.",
    ],
    warn: "The full key is shown only once. If you lose it, create a new key and revoke (switch off) the old one.",
    tip: "Never post your API key in public places like social media or a public code page.",
    demo: "apikey",
  },
  {
    id: "website",
    title: "Test it: see your content as data",
    intro:
      "Before you touch any website, check that BuildFree is serving your content. The API tab is a built-in test page — no code needed.",
    steps: [
      "Open your project and click the “API” tab.",
      "Pick your collection (for example Products).",
      "Paste your API key into the key box.",
      "Click “Send request”. You will see your entries as data — exactly what your website will receive.",
    ],
    code: {
      title: "The same thing with the buildfree package",
      lang: "JavaScript",
      text: `import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY });

const products = await buildfree.getRecords({
  projectSlug: "sweet-crumbs-website",
  collectionSlug: "products",
});

// Each entry: { recordId, data: { name, price, ... }, media: [{ url }] }
products.data.forEach((entry) => {
  console.log(entry.data.name, entry.data.price, entry.media[0]?.url);
});`,
    },
    tip: "If you see your entries here, BuildFree is ready. Next: install the BuildFree package and put them on your website.",
    demo: "website",
  },
  {
    id: "form",
    title: "Build a form (contact, booking, feedback)",
    intro:
      "Create a form in BuildFree, put it on your website, and every message people send is saved for you to read.",
    steps: [
      "Open your project and click the “Forms” tab.",
      "Click “New form”. Type a name. Click “Create form”.",
      "Open the form and click “Add fields”. For each field set a label and a type.",
      "For choice fields (Select, Radio, Checkbox, Multi-select), type each choice and press Enter.",
      "Click “Publish”.",
      "Read messages under “Submissions”.",
    ],
    fieldTypes: [
      ["Text / Textarea", "Short answer / long message"],
      ["Email / Phone", "Contact details"],
      ["Number", "Quantity, guests"],
      ["Select / Radio", "Pick one option"],
      ["Checkbox / Multi-select", "Pick several options"],
      ["Date / Time / Date & time", "Bookings and appointments"],
    ],
    example: {
      title: "Example: “Contact Form” for a bakery",
      rows: [
        ["Your name", "Text"],
        ["Email address", "Email"],
        ["Occasion", "Select — Birthday, Wedding, Other"],
        ["Message", "Textarea"],
      ],
    },
    code: {
      title: "Example code with the buildfree package: send a message",
      lang: "JavaScript",
      text: `// Each key in data must match a field key in your BuildFree form
const result = await buildfree.submitForm({
  projectSlug: "sweet-crumbs-website",
  formSlug: "contact-form",
  data: {
    name: "Rahul Verma",
    email: "rahul@mail.com",
    occasion: "Birthday",
    message: "Need a 1kg cake for Saturday",
  },
});

// result: { success: true, message: "…", submissionId: "…" }`,
    },
    warn: "To add or change fields on a published form, click “Unpublish” first, make your changes, then publish again.",
    demo: "form",
  },
  {
    id: "payments",
    title: "Take payments (Razorpay): link your account",
    intro:
      "Never linked Razorpay before? Follow these in order. You do it once for each project. BuildFree opens the next box only when the one before it is finished.",
    groups: [
      {
        title: "A. In Razorpay — get your two keys",
        steps: [
          "Go to dashboard.razorpay.com and sign in (create a free account if you do not have one).",
          "While you are trying things out, switch the Razorpay dashboard to Test mode.",
          "Open Account & Settings → API Keys and click to generate a Test Key.",
          "Copy the Key ID (it starts with rzp_test_) and the Key Secret. Keep them somewhere safe.",
        ],
      },
      {
        title: "B. In BuildFree — paste the keys",
        steps: [
          "Open your project and click the “Payments” tab.",
          "In “Razorpay Credentials” paste the Key ID and the Key secret, and type your Website URL (the full address, like https://your-site.com).",
          "Click “Validate & save”.",
          "A box “Save your webhook details” opens. Copy the Webhook URL and the Webhook secret. The secret is shown only this once. Tick “I have copied and saved this secret” and close the box.",
        ],
      },
      {
        title: "C. In Razorpay — add the webhook (this is how Razorpay tells BuildFree a payment worked)",
        steps: [
          "In Razorpay go to Settings → Webhooks and add a new webhook.",
          "Paste the Webhook URL into the URL box and the Webhook secret into the Secret box.",
          "Tick the events listed in the “Setup instructions” shown in BuildFree, then create the webhook.",
          "Back in BuildFree click “Test Connection”. It should say the webhook is verified.",
        ],
      },
      {
        title: "D. Finish with a ₹1 test payment",
        steps: [
          "In the “₹1 Test Payment” box click the button to pay ₹1 and complete it in the Razorpay window.",
          "Wait a moment. The status changes to “Connected”. Razorpay is linked!",
        ],
      },
    ],
    statuses: {
      title: "What the status means",
      rows: [
        ["Not connected", "Do part A and B: add your keys."],
        ["Credentials validated", "Do part C: add the webhook, then Test Connection."],
        ["Webhook verified", "Do part D: pay ₹1."],
        ["Connected", "Finished. Your website can take payments."],
        ["Needs attention", "Check the keys and the webhook, then try again."],
      ],
    },
    tip: "With Test keys no real money moves. With Live keys the ₹1 test payment is a real payment.",
    warn: "Your Key Secret and Webhook secret are private. Never put them in your website code, a chat or an email.",
    demo: "payments",
  },
  {
    id: "team",
    title: "Invite your team",
    intro:
      "Let staff add products or read messages without giving them full control. Team members only see the projects you choose.",
    steps: [
      "Click “Team” in the left menu.",
      "Click “New user”.",
      "Enter their Name, Email and a starting Password.",
      "Under Project access, choose the project(s) they can use.",
      "Click “Create user” and share the email and password with them privately.",
    ],
    example: {
      title: "What a team member can do",
      rows: [
        ["See", "Only the projects you shared (under “My Projects”)"],
        ["Collections", "Add, edit and delete entries in published collections"],
        ["Forms", "Read form submissions"],
        ["Orders", "View orders"],
      ],
    },
    demo: "team",
  },
  {
    id: "billing",
    title: "Plans & billing",
    intro:
      "Your plan decides how many projects, collections and API keys you can have. The Dashboard always shows what you are using.",
    steps: [
      "Click “Billing” in the left menu to see your current plan and what it includes.",
      "Compare the plans and click upgrade on the one you want.",
      "Pay securely; your new limits switch on once the payment is confirmed.",
    ],
    tip: "Messages like “You have reached your limit” or “Your subscription is inactive” mean it is time to upgrade or activate a plan.",
  },
];

export const RECIPE = {
  title: "Full example: a bakery website in 15 minutes",
  story:
    "Priya runs Sweet Crumbs Bakery. She wants her cakes on her website, a contact form for custom orders, and online payments.",
  steps: [
    ["Sign up", "Priya creates her account and verifies her email."],
    ["Project", "She creates a project called “Sweet Crumbs Website”."],
    ["Collection", "She makes a “Products” collection with name, price, photo and in_stock — and publishes it."],
    ["Entries", "She adds Chocolate Truffle Cake (₹450) and Butter Cookies (₹180)."],
    ["API key", "She creates “Website key” (it starts with cms_live_) and keeps it in a .env file, never in the web page."],
    ["Website", "She (or her developer) installs the buildfree package and connects the site once. New cakes now appear automatically."],
    ["Form", "She builds a “Contact Form” and publishes it. Orders for wedding cakes arrive in Submissions."],
    ["Payments", "She connects Razorpay. Paid orders show up in Orders."],
    ["Team", "She adds her helper Arjun, who updates prices every morning."],
  ],
};

export const FAQ = [
  ["The “Publish” button is grey.", "Add at least one field to the collection or form first."],
  ["I can't add entries.", "The collection is still a Draft. Open it and click “Publish”."],
  ["I can't add fields to my form.", "The form is published. Click “Unpublish”, edit, then publish again."],
  ["My website shows nothing.", "Check that the collection is published, it has entries, and the API key is Active and copied correctly."],
  ["I lost my API key.", "Create a new key in the API Keys tab and switch off the old one."],
  ["“You have reached your limit”.", "Your plan is full. Delete something you don't need, or upgrade in Billing."],
  ["I didn't get the email code.", "Check spam. Registering again with the same email sends a fresh code."],
  ["“npm is not recognized” / “command not found: npm”.", "Node.js is not installed yet, or the terminal was open before you installed it. Install Node.js (LTS), close the terminal, open a new one and try again."],
  ["My site says “Invalid API key” or “API key is required”.", "The key must start with cms_live_ and match the project. Check you pasted the whole key, with no spaces. For React, the .env file must be called exactly .env, sit in your project folder and use the names VITE_BUILDFREE_API_KEY and VITE_BUILDFREE_PROJECT. After changing .env, stop the site (Ctrl + C) and start it again."],
  ["My site says “Not found” or shows no products.", "Check the project slug and collection slug are typed exactly, and the collection is published."],
  ["The package says “Could not connect to CMS API”, and the browser console mentions CORS.", "The browser is blocking the request because BuildFree is not yet allowing your website's address. It is not a problem with your code or your key. Ask the BuildFree team to allow your website's address, or use a version where the package runs on a server (Next.js, or the optional server in step 8) — those are never blocked this way."],
  ["“Could not connect to CMS API”, with no CORS message.", "Your internet is off, or BuildFree could not be reached. Try again in a moment. The package waits 10 seconds before giving up."],
  ["The Pay button shows a red error in the console.", "Read the error. Check that Razorpay says Connected in the Payments tab, your form is published, the project, collection and form slugs are typed exactly, and your product has a field called price."],
  ["“Valid amount is required in paise”.", "The amount must be a whole number bigger than zero, in paise. ₹789 is 78900. Multiply rupees by 100 and round."],
  ["The site works on my computer but not online.", "Your host needs the same two settings as your .env file. For the React kit these are VITE_BUILDFREE_API_KEY and VITE_BUILDFREE_PROJECT (Vercel: Project → Settings → Environment Variables, then run npx vercel --prod again). For Next.js and the optional server they are BUILDFREE_API_KEY and BUILDFREE_PROJECT. Also check BuildFree allows your live website address."],
  ["Can visitors see my API key?", "On HTML, React and Angular sites, yes: the key is part of the page. That is why you should make a key only for that website, never use your Razorpay secret, and switch the key off in BuildFree if it is misused. Next.js and WordPress keep the key on the server."],
  ["Can I use the buildfree package in WordPress?", "Not directly: WordPress runs PHP and the package is JavaScript. The WordPress guide calls the same BuildFree service from PHP, which also keeps your key on the server."],
];

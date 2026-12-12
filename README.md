# BuildFree Docs

One easy-to-read help page that shows anyone — even without technical knowledge — how to use
BuildFree, put their content on a website, and let AI tools do the technical work.

## Run it

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

To make the files you upload to a web host:

```bash
npm run build
```

The finished site is in the `dist` folder.

## What's on the page

One page that follows the order a new customer works in:

- **Start here**: the Register button and a four-phase journey
- **Phase 1 · Set up BuildFree (steps 1–7)**: create account and sign in, project,
  collection, entries, API key, test it in the API tab, and linking Razorpay (four clear parts, matching the
  Payments tab) — each with a demo video
- **Phase 2 · Your website (steps 8–10)**: step 8 installs the official **buildfree** npm package
  (every method, with examples); step 9 has tabs for **HTML, React, Next.js, Angular and WordPress**. Each tab is the **shortest possible version**: paste about 15 lines (key, project slug, collection slug), run it, and read the result in the console. Under it, three more copy-paste scenarios per tab: **get a form, submit a form, and submit a form with an image** (all printing to the console). The fuller version (products on the page, contact form) sits under a "Next" section in each tab. The package is used directly, with **no server to create** — plus a "same three moves on every website" overview and an optional server for a hidden key,
  each with numbered steps, a copy-ready snippet and a demo video; step 10 takes payments: create a contact form,
  send it, create the order, open Razorpay (one copy-paste file for HTML and React)
- **Phase 3 · Add more (steps 11–13)**: forms, team, plans and billing
- **Phase 4 · AI tools**: a downloadable AI instructions file and ready-made prompts to copy
- **Full example** and **Problems & answers**

## Design

The look follows the CMSX dashboard: near-black panels, a cyan accent, bold sans-serif headings and monospace for slugs and keys.
The whole palette is set in one place, the `@theme` block in `src/index.css`. Mock customer websites in the demo videos
(the shop, WordPress, Razorpay) use the `.light-scope` class there, so they stay light like the real thing.

## The sign-up link

The Register and Sign in buttons use the address in `src/content/links.js`.
**Replace `APP_URL` there with your real BuildFree address** and every button updates.

## Folder structure

```
src/
  App.jsx                 The page layout and Part 1
  content/
    links.js              The Register / Sign in address (change it here)
    guide.js              Words for Phase 1, Phase 3 steps and the FAQ
    website.js            Words for steps 8–9 (the package and the four platforms) and Phase 4 (AI tools)
    payments.js           Words for step 10 (payments)
    sdk-outputs.json      What each snippets/node script printed when run (shown as "You will see")
    demos.jsx             The demo videos: each step's caption and screen
  components/
    Blocks.jsx            Shared pieces: notes, code boxes, tables, steps
    WebsiteGuide.jsx      Steps 8–9 (package and platform tabs) and Phase 4 (AI tools)
    PaymentGuide.jsx      Step 10: create a form, send it, create the payment, open Razorpay
    SlugGuide.jsx         The "which slug do I type" box, shown only in step 8
    DemoVideo.jsx         The video player (play, pause, progress bar, pointer)
    DemoScreens.jsx       Look-alike BuildFree screens used in the videos
    IntegrateScreens.jsx  Editor, terminal, browser and WordPress screens for the step 9 videos
    ShopScreens.jsx       Razorpay window and Orders screens used in the payment video
    MockUI.jsx            Small building blocks for those screens
snippets/                 The code shown on the page, as real files
  minimal/*               The short copy-paste snippet for each tab (HTML, React, Next.js, Angular, WordPress)
  forms/<platform>/*      Get a form / submit a form / submit an image, for each tab (generated from one template)
  html/index.html         The fuller HTML page (loads the package straight from the web)
  payments/pay.html|.jsx  The whole payment flow in one file (step 10)
  nextjs/                 The Next.js example: lib/buildfree.js, app/page.js, ContactForm.js, api/contact/route.js
  node/*.mjs              One runnable file per package function (the "Every command" cards in step 7)
  server/*                The OPTIONAL server (hidden key): server.mjs, index.html
  angular/*.ts
  wordpress/buildfree-snippet.php
my-buildfree-site/        The React starter kit (the code shown for React comes from here)
public/
  buildfree-starter-kit.zip   The starter kit download
  BUILDFREE.md                The AI instructions download
```

## Common changes

- **Change wording, steps, examples or FAQ:** edit the files in `src/content/`.
- **Change a video caption or its speed:** edit `src/content/demos.jsx`
  (`caption` is the text, `duration` is how long a step shows, in milliseconds).
- **Change the starter kit:** edit the files in `my-buildfree-site/`, then rebuild the download
  (Windows Command Prompt or PowerShell):

  ```bash
  tar -a -c -f public/buildfree-starter-kit.zip --exclude=node_modules --exclude=.env my-buildfree-site
  ```

# BuildFree — instructions for AI coding tools

Put this file in the main folder of your website project. Then tell your AI tool:
"Read BUILDFREE.md first and follow it."

---

## What BuildFree is

BuildFree is a headless CMS. The site owner manages content in the BuildFree dashboard.
The website reads that content, sends forms and starts payments through the official
**`buildfree` npm package** (https://www.npmjs.com/package/buildfree), used directly in the code.
Do not create a separate server unless the project already has one or the owner asks for it.

Words used in the dashboard:
- **Project**: one website. It has a slug, e.g. `sweet-crumbs-website`.
- **Collection**: a list of entries with fixed fields (Text, Number, Boolean, Rich Text, Image, File, Date, JSON).
  Only **published** collections can be read.
- **Form**: fields people fill in on the website (Text, Email, Number, Textarea, Select, Multi-select,
  Radio, Checkbox, Date, Time, Date & time, Phone). Only **published** forms accept submissions.
- **API key**: created in the project's API Keys tab. It always starts with `cms_live_`.

## Use the package, not raw HTTP calls

```bash
npm install buildfree
```

```js
import { BuildFree } from "buildfree";            // ESM
// const { BuildFree } = require("buildfree");     // or CommonJS

const buildfree = new BuildFree({ apiKey: "cms_live_..." }); // must start with cms_live_
const projectSlug = "your-project-slug";
```

How to load it:
- **Plain HTML**: `import { BuildFree } from "https://esm.sh/buildfree@1.0.10";` inside `<script type="module">`. Nothing to install.
- **React (Vite)**: `npm install buildfree`; read the key from `import.meta.env.VITE_BUILDFREE_API_KEY` and the project from `import.meta.env.VITE_BUILDFREE_PROJECT`.
- **Angular**: `npm install buildfree`; the package has no type information, so put `// @ts-ignore` above the import.
- **Next.js (App Router)**: use it in server components and route handlers; read `process.env.BUILDFREE_API_KEY` (no `NEXT_PUBLIC_` prefix) so the key stays hidden. Call `await connection()` from `next/server` inside a `<Suspense>` boundary before fetching, so content is fetched on each request.
- **Node scripts**: Node.js 20 or newer, `node --env-file=.env script.mjs`.

| Method | What it does |
|---|---|
| `buildfree.getRecords({ projectSlug, collectionSlug })` | All entries of a collection |
| `buildfree.getRecord({ projectSlug, collectionSlug, recordId })` | One entry |
| `buildfree.getForm({ projectSlug, formSlug })` | A form's definition |
| `buildfree.submitForm({ projectSlug, formSlug, data, files? })` | Submit a form |
| `buildfree.createOrder({ recordId, submissionId, amount })` | Create a Razorpay payment order |

What comes back:
- `getRecords` → `{ success, data: [ { recordId, data: { <field>: value }, media: [ { url, fieldId, ... } ], createdAt } ] }`
- `submitForm` → `{ success, message, submissionId }`
- `createOrder` → `{ success, message, data: { orderId, razorpayOrderId, keyId, amount, currency } }`

Notes:
- Field values are inside `record.data`, keyed by field name, e.g. `record.data.price`.
- Uploaded images and files are **not** in `data`; use `record.media[i].url`.
- Keys in `data` for `submitForm` must match the form's field keys exactly.
- `amount` is in paise (₹1 = 100) and must be a whole number greater than 0. ₹789 → `78900`.
- Every method throws an `Error` with a readable `message` (and `status` when BuildFree answered).
  Show `err.message` to the user, e.g. "Could not load products: Invalid API key".
- File upload: `files: [{ fieldname: "resume", file: new File([buffer], "resume.pdf") }]`.
  The package README shows `path: "./resume.pdf"`, but version 1.0.10 only accepts `file` (a `File` or `Blob`).
- WordPress/PHP cannot use the npm package. Call the same service over HTTP:
  `GET https://api.buildfree.dev/api/v1/public/{projectSlug}/{collectionSlug}` and
  `POST https://api.buildfree.dev/api/v1/public/{projectSlug}/forms/{formSlug}/submit`,
  with the header `x-api-key: cms_live_…`.
- **CORS**: when the package runs in a browser, BuildFree must allow the website's address. If the browser console shows a
  CORS error and the package throws "Could not connect to CMS API", BuildFree is not allowing that address. Tell the
  owner; do not "fix" it in the code. A server-side call (Next.js route, small server) is not affected.

## Payment flow (Razorpay, connected in the project's Payments tab)

1. The page reads the product price with `getRecords` and works out the total.
2. The page calls `submitForm` for the order form → gets `submissionId`.
3. The page calls `createOrder({ recordId, submissionId, amount: Math.round(total * 100) })`.
4. The page loads `https://checkout.razorpay.com/v1/checkout.js` and opens
   `new Razorpay({ key: keyId, order_id: razorpayOrderId, amount, currency, prefill: { name, email, contact },
   notes: { submissionId, buildFreeOrderId: orderId } })`.
5. BuildFree's Razorpay webhook updates the payment to PENDING / CAPTURED / FAILED.
   The browser `handler` callback is NOT proof of payment.

Cash on Delivery: do steps 1–2 only.

## Rules you must follow

1. **A key placed in a web page is public.** For HTML, React and Angular, tell the owner to use an API key made only for
   that website. Never put the Razorpay Key Secret anywhere in website code.
2. Keep the key in an environment variable or one config constant, never scattered through the code, and keep `.env` in `.gitignore`.
3. **Real money**: in the browser the page chooses the amount, so a visitor could change it. If the owner needs
   tamper-proof pricing, do steps 1–3 of the payment flow in a server route (Next.js route handler or a small server)
   that reads the price itself and ignores any price sent by the browser.
4. Only fetch the collections the page needs.
5. Show a friendly message when a list is empty, when loading, and when a request fails.
6. Do not invent field names. Use the field names the site owner gives you (see below), exactly as written.

## This project's BuildFree setup

(The site owner fills this in. Do not paste the API key here.)

- Project slug: `your-project-slug`
- Collections and their fields:
  - `products`: name (Text), price (Number), photo (Image), in_stock (Boolean)
- Forms and their fields:
  - `contact-form`: name (Text), email (Email), occasion (Select), message (Textarea)
  - `order-form`: name, email, phone, address, product, quantity, total
- Payments: Razorpay connected? yes / no

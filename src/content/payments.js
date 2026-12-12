// "Take payments on your website": make a form, send it, create the payment, open Razorpay.
// The code shown is read from /snippets/payments, so the page and the files never disagree.
import payHtmlCode from "../../snippets/payments/pay.html?raw";
import payReactCode from "../../snippets/payments/pay.jsx?raw";
import OUTPUTS from "./sdk-outputs.json";

export const FLOW = [
  { title: "Create a form", send: "Nothing yet — you build it in BuildFree.", get: "A published form" },
  { title: "Send the form", send: "projectSlug, formSlug, data", get: "submissionId" },
  { title: "Create the payment", send: "recordId, submissionId, amount", get: "razorpayOrderId, keyId" },
  { title: "Open Razorpay", send: "keyId, razorpayOrderId, amount", get: "The customer pays. It appears under Orders." },
];

export const FORM_STEPS = [
  "In your project, open the Forms tab and click “New form”.",
  "Form name: Contact Form.",
  "Add the three fields below. The field key must be exactly name, email and message.",
  "Click “Create form”.",
  "Open the form and click “Publish”. A form must be published before your website can send to it.",
];

export const FORM_FIELDS = [
  ["name", "Your name", "Text"],
  ["email", "Email address", "Email"],
  ["message", "Message", "Textarea"],
];

const OPEN_AND_PAY = {
  title: "Fill in the form and click “Pay now”",
  text: "Open the console first (press F12 → Console), then fill in the three boxes and click Pay now. Each step prints as it happens.",
  output: OUTPUTS["pay-flow"],
  check: "A, B, C and D appear and the Razorpay window opens. Pay with Razorpay's test options — then E appears and the order shows in BuildFree → Orders.",
};

const VALUES = {
  title: "Type your key and slugs",
  text: "At the top of the code, type your API key, project slug, collection slug and form slug. The product is the first entry of your collection, and its price field must be called price.",
};

export const PAY_PLATFORMS = [
  {
    id: "html",
    label: "HTML",
    steps: [
      {
        title: "Create a file called pay.html",
        text: "Paste this into it. It has a small form and a Pay button.",
        file: { name: "pay.html", code: payHtmlCode },
      },
      VALUES,
      { title: "Open the page", text: "Double-click pay.html to open it in your browser." },
      OPEN_AND_PAY,
    ],
  },
  {
    id: "react",
    label: "React",
    steps: [
      {
        title: "Install the package",
        text: "In your React app folder, run:",
        cmd: "npm install buildfree",
      },
      {
        title: "Replace src/App.jsx",
        text: "Delete everything in it and paste this.",
        file: { name: "src/App.jsx", code: payReactCode },
      },
      VALUES,
      { title: "Run your app", text: "Open the address it shows.", cmd: "npm run dev" },
      OPEN_AND_PAY,
    ],
  },
];

// What travels at each step, in plain words
export const SENT = [
  {
    title: "B · Send the form — submitForm()",
    rows: [
      ["projectSlug", "Your project's slug", "sweet-crumbs-website"],
      ["formSlug", "Your form's slug", "contact-form"],
      ["data", "What the visitor typed. The keys are your field names.", "{ name, email, message }"],
    ],
    get: "You get back: submissionId — the ticket number of this message.",
  },
  {
    title: "C · Create the payment — createOrder()",
    rows: [
      ["recordId", "Which product is being bought. getRecords() gives every product a recordId.", "6650f1a2…"],
      ["submissionId", "The ticket number from step B. It connects the payment to the customer.", "6651a9d2…"],
      ["amount", "Price × 100, in paise, as a whole number.", "45000 = ₹450"],
    ],
    get: "You get back: orderId, razorpayOrderId, keyId, amount, currency.",
  },
  {
    title: "D · Open Razorpay",
    rows: [
      ["key", "keyId from step C", "rzp_test_…"],
      ["order_id", "razorpayOrderId from step C", "order_…"],
      ["amount, currency", "From step C", "45000, INR"],
      ["name", "Your shop name, shown in the window", "My Shop"],
      ["prefill", "Customer's name and email, so they do not type them again", "{ name, email }"],
      ["notes", "submissionId and orderId, so BuildFree can match the payment", "{ submissionId, … }"],
    ],
    get: "Razorpay tells BuildFree the result. The order shows PENDING, CAPTURED (paid) or FAILED in Orders.",
  },
];

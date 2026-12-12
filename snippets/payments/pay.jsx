import { BuildFree } from "buildfree";

// TYPE YOUR VALUES HERE ------------------------------------------
const API_KEY = "cms_live_paste-your-api-key-here";
const PROJECT_SLUG = "your-project-slug"; // your project's slug
const COLLECTION_SLUG = "products";       // your collection's slug
const FORM_SLUG = "contact-form";         // your form's slug
// ----------------------------------------------------------------

const buildfree = new BuildFree({ apiKey: API_KEY });

// Loads Razorpay's payment window
const loadRazorpay = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = resolve;
    script.onerror = () => reject(new Error("Could not load Razorpay"));
    document.body.appendChild(script);
  });

export default function App() {
  async function pay(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target)); // { name, email, message }

    // A. Which product is being bought? (here: the first one in your collection)
    const products = await buildfree.getRecords({ projectSlug: PROJECT_SLUG, collectionSlug: COLLECTION_SLUG });
    const product = products.data[0];
    if (!product) return console.log("Your collection has no entries yet.");
    const amount = Math.round(Number(product.data.price) * 100); // in paise: ₹1 = 100
    console.log("A. Product recordId:", product.recordId, "| amount in paise:", amount);

    // B. Send the form. BuildFree gives back a submissionId.
    const saved = await buildfree.submitForm({ projectSlug: PROJECT_SLUG, formSlug: FORM_SLUG, data });
    console.log("B. Form saved. submissionId:", saved.submissionId);

    // C. Create the payment with three things
    const order = await buildfree.createOrder({
      recordId: product.recordId,
      submissionId: saved.submissionId,
      amount,
    });
    console.log("C. Order created. razorpayOrderId:", order.data.razorpayOrderId, "| keyId:", order.data.keyId);

    // D. Open the Razorpay payment window
    await loadRazorpay();
    new window.Razorpay({
      key: order.data.keyId,
      order_id: order.data.razorpayOrderId,
      amount: order.data.amount,
      currency: order.data.currency,
      name: "My Shop",
      prefill: { name: data.name, email: data.email },
      notes: { submissionId: saved.submissionId, buildFreeOrderId: order.data.orderId },
      handler: (response) => console.log("E. Paid. Razorpay payment id:", response.razorpay_payment_id),
    }).open();
    console.log("D. Razorpay window opened");
  }

  return (
    <>
      <form onSubmit={pay}>
        <input name="name" placeholder="Your name" required />
        <input name="email" type="email" placeholder="Email" required />
        <textarea name="message" placeholder="Message" required />
        <button>Pay now</button>
      </form>
      <p>Open the console (press F12) to watch each step.</p>
    </>
  );
}

// The whole payment process in one file, step by step.
// It sends your "contact-form" and creates a Razorpay payment for it.
// Needs: Razorpay connected in your project's Payments tab (use Razorpay TEST keys while trying this).
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY });
const projectSlug = process.env.BUILDFREE_PROJECT;

// Step 1: pick the product to buy (the first one in your products collection)
const products = await buildfree.getRecords({ projectSlug, collectionSlug: "products" });
const product = products.data[0];
if (!product) {
  console.log("Your products collection has no entries yet.");
  process.exit(0);
}
const price = Number(product.data.price); // in rupees, read from BuildFree — never from the browser
console.log(`Step 1: Product is "${product.data.name}" at ₹${price}`);

// Step 2: send your form. BuildFree gives back a submissionId (the ticket number).
const saved = await buildfree.submitForm({
  projectSlug,
  formSlug: "contact-form", // CHANGE ME to your form's slug
  data: {
    // CHANGE ME: each key must match a field name in your form
    name: "Test Customer",
    email: "test@example.com",
    message: "I want to buy " + product.data.name,
  },
});
console.log(`Step 2: Form sent. submissionId = ${saved.submissionId}`);

// Step 3: create the payment. The amount is in PAISE (₹1 = 100 paise), as a whole number.
const order = await buildfree.createOrder({
  recordId: product.recordId,
  submissionId: saved.submissionId,
  amount: Math.round(price * 100),
});
console.log("Step 3: Payment created");
console.log(`  BuildFree order id : ${order.data.orderId}`);
console.log(`  Razorpay order id  : ${order.data.razorpayOrderId}`);
console.log(`  Razorpay key id    : ${order.data.keyId}`);
console.log(`  Amount to pay      : ${order.data.amount} paise (₹${order.data.amount / 100}) ${order.data.currency}`);

// Step 4 happens in the customer's browser: open Razorpay Checkout with keyId and razorpayOrderId.
console.log("\nNext: your web page gives keyId and razorpayOrderId to Razorpay Checkout.");

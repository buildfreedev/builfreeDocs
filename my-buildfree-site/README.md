# My BuildFree website (starter kit)

A tiny shop website that reads products from BuildFree, sends a contact form
and takes payments with Razorpay. It uses the official **buildfree** npm package
(https://www.npmjs.com/package/buildfree) directly in the page — there is no server to create.

## Start

1. Install Node.js (LTS) from https://nodejs.org
2. Open this folder in a terminal and run:

   ```
   npm install
   ```

3. Rename `.env.example` to `.env` and paste your API key (starts with `cms_live_`)
   and your project slug.
4. Run:

   ```
   npm run dev
   ```

5. Open the address it shows (usually http://localhost:5173)

## What BuildFree needs

- A published collection called `products` with fields `name` (Text), `price` (Number),
  `photo` (Image) and `in_stock` (Boolean)
- A published form called `contact-form` with fields `name`, `email`, `occasion`, `message`
- For payments: a published form called `order-form` with fields `name`, `email`, `phone`,
  `address`, `product`, `quantity`, `total`, and Razorpay connected in the Payments tab

## Files

```
src/buildfree.js     creates the BuildFree client (reads your key from .env)
src/Products.jsx     shows your products
src/ContactForm.jsx  sends the contact form
src/BuyButton.jsx    takes a payment
src/App.jsx          puts the page together
```

## Good to know

The key in `.env` starts with `VITE_`, which means it is placed inside your website, so visitors can see it.
Use an API key made just for this website. Never put your Razorpay secret here.

## Put it online

Run `npx vercel`, then add VITE_BUILDFREE_API_KEY and VITE_BUILDFREE_PROJECT under
Project → Settings → Environment Variables in Vercel, and run `npx vercel --prod`.

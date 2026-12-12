import { useState } from 'react'
import { getBuildFree, projectSlug } from './buildfree'

// Loads Razorpay's payment window script only when someone clicks Buy
const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })

// "Buy now": asks for delivery details, saves the order, creates the payment and opens Razorpay.
export default function BuyButton({ product }) {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')

  const pay = async (event) => {
    event.preventDefault()
    const customer = Object.fromEntries(new FormData(event.target))
    setStatus('Opening payment…')
    const buildfree = getBuildFree()

    // 1. Save the order in your "order-form" form. BuildFree gives back a submissionId.
    const saved = await buildfree.submitForm({
      projectSlug,
      formSlug: 'order-form',
      data: { ...customer, product: product.data.name, quantity: 1, total: product.data.price },
    })

    // 2. Create the payment. The amount is in paise (₹1 = 100 paise), as a whole number.
    const order = await buildfree.createOrder({
      recordId: product.recordId,
      submissionId: saved.submissionId,
      amount: Math.round(Number(product.data.price) * 100),
    })

    // 3. Open the Razorpay payment window
    if (!(await loadRazorpay())) throw new Error('Could not load the payment window.')
    setStatus('')
    new window.Razorpay({
      key: order.data.keyId,
      order_id: order.data.razorpayOrderId,
      amount: order.data.amount,
      currency: order.data.currency,
      name: 'My Shop',
      description: product.data.name,
      prefill: { name: customer.name, email: customer.email, contact: customer.phone },
      // Lets BuildFree's webhook find the saved order
      notes: { submissionId: saved.submissionId, buildFreeOrderId: order.data.orderId },
      // This only means the window closed — BuildFree's webhook confirms the real payment
      handler: () => setStatus('Thank you! Your payment is being confirmed.'),
    }).open()
  }

  if (!open) return <button onClick={() => setOpen(true)}>Buy now</button>

  return (
    <form onSubmit={pay} className="buy">
      <input name="name" placeholder="Your name" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="phone" placeholder="Phone" required />
      <textarea name="address" placeholder="Delivery address" rows="2" required />
      <button type="submit">Pay ₹{product.data.price}</button>
      {status && <p>{status}</p>}
    </form>
  )
}

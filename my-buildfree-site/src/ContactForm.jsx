import { useState } from 'react'
import { getBuildFree, projectSlug } from './buildfree'

// Sends the "contact-form" form. Each input's `name` must match a field key in BuildFree.
export default function ContactForm() {
  const [status, setStatus] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.target
    setStatus('Sending…')
    const result = await getBuildFree().submitForm({
      projectSlug,
      formSlug: 'contact-form',
      data: Object.fromEntries(new FormData(form)),
    })
    if (result.success) form.reset()
    setStatus(result.success ? 'Thank you! We got your message.' : result.message || 'Something went wrong.')
  }

  return (
    <form onSubmit={onSubmit} className="contact">
      <h2>Contact us</h2>
      <input name="name" placeholder="Your name" required />
      <input name="email" type="email" placeholder="Email address" required />
      <select name="occasion" defaultValue="Birthday">
        <option>Birthday</option>
        <option>Wedding</option>
        <option>Other</option>
      </select>
      <textarea name="message" placeholder="Message" rows="4" required />
      <button type="submit">Send</button>
      {status && <p>{status}</p>}
    </form>
  )
}

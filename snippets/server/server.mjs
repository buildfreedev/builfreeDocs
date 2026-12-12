// A tiny server that sits between your website and BuildFree.
// It uses the official "buildfree" package and holds your API key,
// so visitors to your website can never see the key.
import express from 'express'
import { BuildFree } from 'buildfree'

// Read from your .env file (see the steps). Never type the key into your web page.
const buildfree = new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY })
const projectSlug = process.env.BUILDFREE_PROJECT

const app = express()
app.use(express.json())
app.use(express.static('public')) // your web page (index.html) lives in the "public" folder

// Show the products collection
app.get('/api/products', async (req, res) => {
  res.json(await buildfree.getRecords({ projectSlug, collectionSlug: 'products' }))
})

// Send the contact form. The keys (name, email, message) must match your BuildFree form fields.
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body
  res.json(await buildfree.submitForm({ projectSlug, formSlug: 'contact-form', data: { name, email, message } }))
})

app.listen(3000, () => console.log('Your site is running: open http://localhost:3000'))

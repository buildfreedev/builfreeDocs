import { useEffect, useState } from 'react'
import { getBuildFree, projectSlug } from './buildfree'
import BuyButton from './BuyButton'

// Shows the entries of the "products" collection.
// Each entry looks like: { recordId, data: { name, price, ... }, media: [{ url }] }
export default function Products() {
  const [products, setProducts] = useState(null)

  useEffect(() => {
    getBuildFree()
      .getRecords({ projectSlug, collectionSlug: 'products' })
      .then((result) => setProducts(result.data ?? []))
  }, [])

  if (!products) return <p>Loading products…</p>
  if (products.length === 0) return <p>No products yet. Add entries in BuildFree and publish the collection.</p>

  return (
    <div className="grid">
      {products.map((p) => (
        <div key={p.recordId} className="card">
          {p.media?.[0]?.url && <img src={p.media[0].url} alt={p.data.name} />}
          <h3>{p.data.name}</h3>
          <p className="price">₹{p.data.price}</p>
          {p.data.in_stock === false ? <p>Out of stock</p> : <BuyButton product={p} />}
        </div>
      ))}
    </div>
  )
}

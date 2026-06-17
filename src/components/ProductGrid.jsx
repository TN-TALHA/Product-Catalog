// src/components/ProductGrid.jsx

// Props:
//   products — array of product objects (already filtered by search)

import ProductCard from "./ProductCard"

export default function ProductGrid({ products }) {

  // Edge case: what if search returns nothing?
  if (products.length === 0) {
    return (
      <p style={{ textAlign: "center", color: "#888", padding: "40px" }}>
        No products found.
      </p>
    )
    // returning early from a component is totally valid
    // React just renders whatever you return
  }

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      // auto-fill = fit as many columns as possible
      // minmax(220px, 1fr) = each column is at least 220px, max flexible
      // this gives you a responsive grid with zero media queries
      gap: "20px"
    }}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
        // key={product.id} — use the real API id, not the index
        // always prefer a real unique id over array index when available
      ))}
    </div>
  )
}
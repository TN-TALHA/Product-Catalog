// src/components/ProductCard.jsx

// Props:
//   product — one product object { id, title, price, image, category }

export default function ProductCard({ product }) {
  return (
    <div style={{
      border: "1px solid #eee", borderRadius: "8px",
      overflow: "hidden", background: "#fff",
      display: "flex", flexDirection: "column",
      transition: "box-shadow 0.2s"
    }}>

      {/* Product image */}
      <div style={{ padding: "20px", background: "#fafafa", textAlign: "center", height: "180px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img
          src={product.image}
          alt={product.title}
          style={{ maxHeight: "140px", maxWidth: "100%", objectFit: "contain" }}
          // objectFit: contain — scales image to fit without cropping
        />
      </div>

      {/* Product info */}
      <div style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column" }}>

        {/* Category badge */}
        <span style={{
          fontSize: "0.7rem", textTransform: "uppercase",
          letterSpacing: "1px", color: "#888", marginBottom: "6px"
        }}>
          {product.category}
        </span>

        {/* Title — clamped to 2 lines so cards stay same height */}
        <p style={{
          fontSize: "0.9rem", color: "#222",
          marginBottom: "12px", flex: 1,
          display: "-webkit-box",
          WebkitLineClamp: 2,         // max 2 lines
          WebkitBoxOrient: "vertical",
          overflow: "hidden"
        }}>
          {product.title}
        </p>

        {/* Price */}
        <p style={{ fontSize: "1.1rem", fontWeight: "bold", color: "#183028" }}>
          ${product.price}
        </p>

      </div>
    </div>
  )
}
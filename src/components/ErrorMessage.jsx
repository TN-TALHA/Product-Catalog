// src/components/ErrorMessage.jsx

// Props:
//   message — the error string from App state

export default function ErrorMessage({ message }) {
  return (
    <div style={{
      textAlign: "center", padding: "40px",
      color: "#c0392b", background: "#fdf0ee",
      borderRadius: "8px", margin: "20px 0"
    }}>
      <p style={{ fontSize: "1.1rem", marginBottom: "8px" }}>Something went wrong</p>
      <p style={{ color: "#888", fontSize: "0.9rem" }}>{message}</p>
      <p style={{ color: "#888", fontSize: "0.9rem", marginTop: "8px" }}>Check your internet connection and refresh.</p>
    </div>
  )
}
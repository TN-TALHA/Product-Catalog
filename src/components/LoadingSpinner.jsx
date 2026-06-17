// src/components/LoadingSpinner.jsx
// No props needed — it just shows a loading message

export default function LoadingSpinner() {
  return (
    <div style={{ textAlign: "center", padding: "60px", color: "#888" }}>
      <div style={{
        width: "40px", height: "40px",
        border: "3px solid #eee",
        borderTop: "3px solid #183028",
        borderRadius: "50%",
        margin: "0 auto 16px",
        animation: "spin 0.8s linear infinite"
        // CSS animation — add the keyframe in index.css (see below)
      }} />
      <p>Loading products...</p>
    </div>
  )
}
// src/components/SearchBar.jsx

// Props:
//   value    — current search string (from App state)
//   onChange — function to update it (setSearch from App)

export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ marginBottom: "28px", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        // value is CONTROLLED — it always shows what the state says
        // this is called a "controlled input" in React

        onChange={e => onChange(e.target.value)}
        // e = the event object (browser gives this automatically)
        // e.target.value = what's currently typed in the box
        // we pass it up to App via onChange, which calls setSearch
        // App updates state → React redraws → input shows new value
        // this is the controlled input loop

        style={{
          width: "100%", maxWidth: "400px",
          padding: "12px 16px", fontSize: "1rem",
          border: "1px solid #ddd", borderRadius: "6px",
          outline: "none"
        }}
      />
    </div>
  )
}
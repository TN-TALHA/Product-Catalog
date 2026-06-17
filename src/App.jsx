// src/App.jsx
import { useState, useEffect } from "react"  
// useState  — you already know this, stores data
// useEffect — new: runs code after the component renders

import ProductGrid from "./components/ProductGrid"
import LoadingSpinner from "./components/LoadingSpinner"
import ErrorMessage from "./components/ErrorMessage"
import SearchBar from "./components/SearchBar"

export default function App() {

  // --- STATE ---

  const [products, setProducts] = useState([])
  // products = the array of items fetched from the API
  // starts empty — we haven't fetched anything yet

  const [loading, setLoading] = useState(true)
  // loading = are we currently waiting for the API?
  // starts true because we immediately fetch on load

  const [error, setError] = useState(null)
  // error = did something go wrong?
  // starts null (no error yet)
  // if fetch fails, we store the error message here

  const [search, setSearch] = useState("")
  // search = what the user typed in the search box
  // starts empty


  // --- FETCH DATA ---

  useEffect(() => {
    // This runs ONCE when App first appears on screen
    // The empty [] dependency array ensures it never runs again

    // We define an async function inside useEffect
    // (useEffect itself can't be async, so we define one inside and call it)
    async function fetchProducts() {
      try {
        // try = attempt this, if it throws an error jump to catch

        setLoading(true)   // show spinner while waiting
        setError(null)     // clear any old error

        const response = await fetch("https://fakestoreapi.com/products")
        // fetch() sends a GET request to the URL
        // await = pause here until the response comes back
        // response is not the data yet — it's the raw HTTP response

        if (!response.ok) {
          // response.ok is true for 200-299 status codes
          // if false (404, 500, etc.) we throw an error manually
          throw new Error("Failed to fetch products")
        }

        const data = await response.json()
        // .json() reads the response body and parses it as JSON
        // await again because this is also async
        // NOW data is the actual array of products

        setProducts(data)
        // store the array in state — React redraws, ProductGrid appears

      } catch (err) {
        // if ANYTHING in the try block throws, we land here
        setError(err.message)
        // store the error message in state — React redraws, ErrorMessage appears
      } finally {
        // finally runs whether try succeeded OR catch ran
        setLoading(false)
        // always turn off the spinner at the end
      }
    }

    fetchProducts()
    // call the function we just defined

  }, [])
  // [] = run once on mount, never again


  // --- SEARCH FILTER ---

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
    // .toLowerCase() on both sides so "backpack" matches "Backpack"
    // .includes() checks if the search string exists inside the title
    // this runs every render — it's instant because filtering an array in memory is fast
  )


  // --- RENDER ---

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 20px", fontFamily: "Arial, sans-serif" }}>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <h1 style={{ color: "#183028", fontSize: "2rem", marginBottom: "4px" }}>ENTROSEA STORE</h1>
        <p style={{ color: "#888" }}>Find what you love</p>
      </div>

      {/* Search bar — always visible */}
      <SearchBar value={search} onChange={setSearch} />

      {/* Conditional rendering — exactly like the quiz but now three conditions */}
      {loading && <LoadingSpinner />}
      {/* if loading is true, show spinner */}

      {error && <ErrorMessage message={error} />}
      {/* if error has a value (not null), show error */}

      {!loading && !error && (
        <ProductGrid products={filteredProducts} />
        // only show products if NOT loading AND no error
        // pass filteredProducts (not raw products) so search works
      )}

    </div>
  )
}
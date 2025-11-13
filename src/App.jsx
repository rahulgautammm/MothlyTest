import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import useProducts from "./hooks/useProducts.jsx";

export default function App() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const { products, loading, error, refetch } = useProducts();

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 180);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav */}
      <nav className="bg-white border-b">
        <div className="container-max flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <svg className="h-5 w-5 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            <span className="font-medium text-gray-800">Web3 Shopping Cart</span>
          </div>

          <div className="nav-search">
            <SearchBar value={query} onChange={setQuery} small />
          </div>
        </div>
      </nav>

      {/* Centered header */}
      <header className="py-10">
        <div className="container-max header-center">
          <h1>Store</h1>
          <p>Buy with web3 wallet!</p>
        </div>
      </header>

      {/* Main */}
      <main className="container-max pb-16">
        {loading && <div className="text-center py-8 text-gray-600">Loading products…</div>}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded mb-6">
            <div className="font-medium">Error</div>
            <div className="mt-1 text-sm">{error}</div>
            <button onClick={refetch} className="mt-3 px-3 py-1 bg-black text-white rounded text-sm">
              Retry
            </button>
          </div>
        )}

        <ProductGrid products={products} query={debouncedQuery} loading={loading} />
      </main>
    </div>
  );
}

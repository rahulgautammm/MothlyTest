import React, { useMemo } from "react";
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products = [], query = "", loading = false }) {
  const q = (query || "").trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!q) return products;
    return products.filter((p) => {
      const name = (p.name || p.title || "").toString().toLowerCase();
      const desc = (p.description || "").toString().toLowerCase();
      return name.includes(q) || desc.includes(q) || (p.category || "").toLowerCase().includes(q);
    });
  }, [products, q]);

  if (loading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="product-card" style={{ height: 460 }} />
        ))}
      </div>
    );
  }

  if (!filtered.length) {
    return <div className="text-center text-gray-500 py-10">No products found.</div>;
  }

  return (
    <section className="product-grid">
      {filtered.map((product) => (
        <ProductCard key={product.id || product.title} product={product} />
      ))}
    </section>
  );
}

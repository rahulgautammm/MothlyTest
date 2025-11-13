import React from "react";
import formatPrice from "../utils/formatPrice.js";

export default function ProductCard({ product = {} }) {
  const name = product.name || product.title || "Product";
  const image = product.image || product.thumbnail;

  return (
    <article className="product-card" style={{ height: 460 }}>
      <div className="product-image-wrap" style={{ padding: "28px 18px" }}>
        <img
          src={image}
          alt={name}
          className="product-image"
          style={{ maxHeight: 220, width: "auto" }}
          onError={(e) => {
            e.currentTarget.src =
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='100%25' height='100%25' fill='%23f8fafc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23cbd5e1' font-size='18'%3ENo Image%3C/text%3E%3C/svg%3E";
          }}
        />
      </div>

      <div className="product-body" style={{ padding: "14px 18px" }}>
        <h3 className="product-title line-clamp-2" style={{ marginBottom: 6 }}>{name}</h3>
        <div className="product-category" style={{ marginBottom: 8, color: "#777", fontSize: 13 }}>
          {product.category}
        </div>

        <div className="product-price" style={{ marginBottom: 12 }}>{formatPrice(product.price)}</div>

        {/* Ensure button stays at bottom */}
        <div style={{ width: "100%", marginTop: "auto" }}>
          <button
            onClick={() => alert(`View details for: ${name}`)}
            className="btn-details"
            style={{ width: "100%", padding: "10px 12px", borderRadius: 8 }}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

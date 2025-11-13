import { useEffect, useState, useCallback } from "react";

/**
 * useProducts (JSX file as requested)
 * - Default API: Fake Store API
 * - Returns { products, loading, error, refetch }
 * - Handles cases where the response is not JSON (renders friendly message)
 */

export default function useProducts(apiUrl = "https://fakestoreapi.com/products") {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(apiUrl, { headers: { Accept: "application/json" } });

      // If server returns HTML (like an index.html) or wrong content-type, show readable error
      const contentType = res.headers.get("content-type") || "";
      if (!res.ok) {
        // Try to get text to show meaningful message
        const text = await res.text();
        throw new Error(`API returned status ${res.status} — ${text.slice(0, 200)}`);
      }
      if (!contentType.includes("application/json")) {
        const text = await res.text();
        throw new Error(
          `Unexpected response content type: ${contentType || "unknown"}. Response starts with: ${text.slice(
            0,
            200
          )}`
        );
      }

      const data = await res.json();

      // FakeStore returns an array; adapt to UI-friendly shape
      const adapted = Array.isArray(data)
        ? data.map((p) => ({
            id: p.id,
            name: p.title || p.name,
            title: p.title || p.name,
            image: p.image,
            price: p.price,
            description: p.description,
            category: p.category,
            rating: p.rating,
            raw: p,
          }))
        : [];

      setProducts(adapted);
    } catch (err) {
      setError(err.message || "Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
}

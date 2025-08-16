// pages/index.js
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]); // ensure it's an array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        if (res.ok && Array.isArray(data)) {
          setProducts(data);
        } else {
          setError(data.error || "Something went wrong");
        }
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>
      {products.length > 0 ? (
        <ul>
          {products.map((p) => (
            <li key={p._id}>
              {p.name} - ${p.price}
            </li>
          ))}
        </ul>
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
}
import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard"

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=12");
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);
  if (loading === true) {
    return <p>Loading....</p>;
  }
  if (error === true) {
    return <p>Coud not load the products</p>;
  }
  return (
    <>
      <h1>Home</h1>
      <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
      </div>
    </>
  );
}

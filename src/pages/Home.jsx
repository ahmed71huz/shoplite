import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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
  if(error === true){
    return <p>Coud not load the products</p>
  }
  return (
    <>
      <h1>Home</h1>
      <div>
        {products.map((p) =>(
            <div key={p.id}>
                <img src={p.thumbnail} alt={p.title}></img>
                <Link to={"/product/" + p.id}><h3>{p.title}</h3></Link>
                <p>{p.price}</p>
            </div>
            
        ))}
      </div>
    </>
  );
}

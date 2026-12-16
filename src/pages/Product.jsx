import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../CartContext";

function Product() {
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("https://dummyjson.com/products/" + id);
        if (!res.ok) {
          throw new Error("could not fetch ");
        }
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(true);
      }
    }
    load();
  }, [id]);

  if (error) return <p>Could not load the product</p>;
  if (!product) return <p>Loading ...</p>;

  return (
    <div className="product">
      <Link to="/">Back</Link>
      <h1>{product.title}</h1>
      <img src={product.thumbnail} 
      alt={product.title} width="230"/>
      <h4>{product.price} $</h4>
      <p>{product.description} </p>
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </div>
  );
}
export default Product;

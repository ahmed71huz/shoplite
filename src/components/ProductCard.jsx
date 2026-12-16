import { Link } from "react-router-dom";
import { useCart } from '../CartContext'
export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title}></img>
      <Link to={"/product/" + product.id}>
        <h3>{product.title}</h3>
      </Link>
      <p className="price">${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to cart </button>
    </div>
  );
}

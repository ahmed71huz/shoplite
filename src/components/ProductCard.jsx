import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div>
      <img src={product.thumbnail} alt={product.title}></img>
      <Link to={"/product/" + product.id}>
        <h3>{product.title}</h3>
      </Link>
      <p>{product.price}</p>
    </div>
  );
}

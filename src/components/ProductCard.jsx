import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title}></img>
      <Link to={"/product/" + product.id}>
        <h3>{product.title}</h3>
      </Link>
      <p className="price">{product.price}</p>
    </div>
  );
}

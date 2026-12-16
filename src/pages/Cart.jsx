import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

export default function Cart() {
  const { cart, total, changeQty, removeFromCart } = useCart();

  if (cart.length === 0) {
    return (
      <>
        <p>Your cart is empty</p>
        <Link to="/">GO shopping</Link>
      </>
    );
  }
  return (
    <>
      <h1>Cart</h1>
      {cart.map((item) => (
        <div key={item.id} className="cart-row">
          <img src={item.thumbnail} alt={item.title} width="110" />
          <p>
            {item.title} - {item.qty}
          </p>
          <p>${(item.price * item.qty).toFixed(2)}</p>
          <button onClick={() => changeQty(item.id, 1)}>+</button>
          <button onClick={() => changeQty(item.id, -1)}>-</button>
          <button onClick={() => removeFromCart(item.id)}>❌</button>
        </div>
      ))}
      <p className="total">Total: ${total.toFixed(2)}</p>
    </>
  );
}

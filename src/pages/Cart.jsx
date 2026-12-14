import { useCart} from "../CartContext"

export default function Cart(){
    const { cart, total } = useCart()

    return(
        <>
        <h1>Cart</h1>
        {cart.map((item) => (
            <div key={item.id} >
                <img src={item.thumbnail} alt={item.title} />
                <p>{item.title}{item.qty}</p>
            </div>
        ))}
        <p>Total: ${total.toFixed(2)}</p>
    </>
    )
};
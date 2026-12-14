import { Link } from "react-router-dom"
import { useCart } from "../CartContext"

function Navbar(){
    const { totalQty } = useCart()
    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/cart">Cart ({totalQty})</Link>
        </nav>
    )
}

export default Navbar;
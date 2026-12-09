import {Routes, Route} from "react-router-dom"
import './App.css'
import Navbar from "./components/Navbar"
import Cart from "./pages/Cart"
import Home from "./pages/Home"
import Product from "./pages/Product"



function App() {

  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home  />} />
      
      <Route path="/cart" element={<Cart />} />
      <Route path="/product/:id" element={<Product />} />
    </Routes>
    </>
  )
}

export default App

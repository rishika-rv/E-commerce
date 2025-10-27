import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import OrderConfirmation from "./pages/OrderConfirmation";
import About from "./pages/About";
import "./App.css";

export default function App() {
  return (
    <> 
    
      <div className="container">
      <nav className="nav-bar">
        <Link to="/">Home</Link> | 
        <Link to="/cart">Cart</Link> | 
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/about" element={<About />} />
      </Routes>
      </div>
      </>
   
  );
}
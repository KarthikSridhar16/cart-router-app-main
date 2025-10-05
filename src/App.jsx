import { useMemo, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Products from "./components/Products.jsx";
import CartPage from "./components/CartPage.jsx";

export default function App() {
  const [cart, setCart] = useState([]);
  const nav = useNavigate();

  function handleAddToCart(item) {
    const exists = cart.some(p => p.id === item.id);
    if (exists) {
      alert("Item already added to the cart");
      return;
    }
    setCart(prev => [...prev, item]);
  }

  function handleRemoveFromCart(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  const totalINR = useMemo(
    () => cart.reduce((sum, p) => sum + Math.round(p.price * 83), 0),
    [cart]
  );

  return (
    <div>
      <header className="header">
        <div className="v-container flex items-center justify-between py-3">
          <h1 className="text-xl font-extrabold tracking-tight">Cart Router App</h1>
          <Navbar count={cart.length} onOpenCart={() => nav("/cart")} />
        </div>
      </header>

      <main className="v-container py-6">
        <Routes>
          <Route path="/" element={<Products onAddToCart={handleAddToCart} />} />
          <Route
            path="/cart"
            element={
              <CartPage
                items={cart}
                onRemove={handleRemoveFromCart}
                totalINR={totalINR}
              />
            }
          />
          <Route path="*" element={<div className="muted">Not Found</div>} />
        </Routes>
      </main>
    </div>
  );
}

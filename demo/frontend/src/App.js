import { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-dark px-3 d-flex justify-content-between">
        <span className="navbar-brand">🛒 Mini Amazon</span>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search products..."
          className="form-control w-50"
          onChange={(e) => setSearch(e.target.value)}
        />

        <span className="text-white">Cart: {cart.length}</span>
      </nav>

      <ProductList addToCart={addToCart} search={search} />
      <Cart cart={cart} removeFromCart={removeFromCart} />
    </div>
  );
}

export default App;
 
import { useState } from "react";
import Header from "./Header.jsx";
import ProductList from "./ProductList.jsx";
import ProductCard from "./ProductCard.jsx";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((c) => c + 1);
  };

  return (
    <div>
      <Header />
      <ProductList onAddToCart={handleAddToCart} />
      <p>Cart Count: {cartCount}</p>
    </div>
  );
}

export default App;

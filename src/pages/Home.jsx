import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductList from '../components/ProductList';
import Cart from '../components/Cart';

function Home() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [filter, setFilter] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Load user
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Load cart
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/product/GetAllProducts");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/login");
  };

  const addToCart = (product) => {
    let updated = [...cart];
    const index = updated.findIndex(i => i.id === product.id);
    if (index !== -1) {
      updated[index].qty += 1;
    } else {
      updated.push({ ...product, qty: 1 });
    }
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const removeItem = (id) => {
    const updated = cart.filter(i => i.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleCheckout = async () => {
    try {
      if (!user) {
        alert("Please login first");
        navigate("/login");
        return;
      }
      if (cart.length === 0) {
        alert("Cart is empty");
        return;
      }
      const items = cart.map(item => ({
        productId: item.id,
        qty: item.qty
      }));
      const payload = {
        externalID: 1001,
        userId: user.id,
        items: items,
        totalPrice: totalPrice
      };
      await axios.post("http://localhost:5000/order/create-order", payload);
      alert("Order placed successfully");
      clearCart();
      setShowCart(false);
    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        user={user}
        showMenu={showMenu}
        setShowMenu={setShowMenu}
        cart={cart}
        setShowCart={setShowCart}
        handleLogout={handleLogout}
      />
      <Hero />
      <ProductList
        products={products}
        loading={loading}
        error={error}
        filter={filter}
        setFilter={setFilter}
        addToCart={addToCart}
      />
      <Cart
        showCart={showCart}
        setShowCart={setShowCart}
        cart={cart}
        removeItem={removeItem}
        clearCart={clearCart}
        totalPrice={totalPrice}
        handleCheckout={handleCheckout}
      />
    </div>
  );
}

export default Home;
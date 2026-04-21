import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const [availabilityMsg, setAvailabilityMsg] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/Product/GetProductById/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");

        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const checkAvailability = async (productId, qty) => {
    try {
      const res = await fetch('http://localhost:5000/product/checkAvilability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, qty })
      });

      if (!res.ok) return false;

      const data = await res.json();

      return data.isAvailable;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const addToCart = (product, qty) => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    let updated = [...storedCart];

    const index = updated.findIndex(i => i.id === product.id);

    if (index !== -1) {
      updated[index].qty += qty;
    } else {
      updated.push({ ...product, qty });
    }

    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const handleAdd = async () => {
    setAvailabilityMsg("Checking availability...");

    const finalQty = product.type === 'SparePart' ? qty : 1;

    const available = await checkAvailability(product.id, finalQty);

    if (available) {
      addToCart(product, finalQty);
      setAvailabilityMsg("Added to cart successfully");

      setTimeout(() => {
        navigate('/');
      }, 800);
    } else {
      setAvailabilityMsg("Product not available in requested quantity");
    }
  };

  const incrementQty = () => setQty(prev => prev + 1);
  const decrementQty = () => setQty(prev => (prev > 1 ? prev - 1 : 1));

  // States
  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="text-red-500 p-6">{error}</p>;
  if (!product) return <p className="p-6">Product not found</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow">

        {/* Back */}
        <button
          onClick={() => navigate('/')}
          className="mb-4 text-indigo-600 hover:underline"
        >
          ← Back
        </button>

        {/* Product Info */}
        <h2 className="text-2xl font-bold text-gray-800">
          {product.name}
        </h2>

        <p className="text-gray-500 mt-1">
          {product.type}
        </p>

        <p className="text-indigo-600 font-semibold text-xl mt-4">
          Rs {product.price.toLocaleString()}
        </p>

        {/* Qty selector only for SpareParts */}
        {product.type === 'SparePart' && (
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={decrementQty}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              -
            </button>

            <span className="text-lg font-semibold">{qty}</span>

            <button
              onClick={incrementQty}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              +
            </button>
          </div>
        )}

        {/* Add Button */}
        <button
          onClick={handleAdd}
          className="mt-6 w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
        >
          Add to Cart
        </button>

        {/* Status Message */}
        {availabilityMsg && (
          <p className={`mt-4 text-sm font-semibold ${
            availabilityMsg.includes("❌") ? "text-red-500" : "text-green-600"
          }`}>
            {availabilityMsg}
          </p>
        )}

      </div>
    </div>
  );
}

export default ProductDetail;
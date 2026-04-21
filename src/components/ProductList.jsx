import React from 'react';
import { useNavigate } from 'react-router-dom';

function ProductList({ products, loading, error, filter, setFilter }) {
  const navigate = useNavigate();
  const filteredProducts = products.filter(p => filter === "All" ? true : p.type === filter);
  const tabs = [
    { label: "All", value: "All" },
    { label: "Vehicles", value: "Vehicle" },
    { label: "Spare Parts", value: "SparePart" }
  ];

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="flex gap-4 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-1.5 text-sm rounded-full ${
              filter === tab.value ? "bg-indigo-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            className="bg-white p-5 rounded-xl border hover:shadow-md transition cursor-pointer"
          >
            <h3 className="font-semibold text-gray-800">{product.name}</h3>
            <p className="text-xs text-gray-400 mt-1">{product.type}</p>
            <div className="flex justify-between items-center mt-4">
              <p className="text-indigo-600 font-semibold">Rs {product.price.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
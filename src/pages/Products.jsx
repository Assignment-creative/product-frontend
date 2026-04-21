import React from 'react';
import { useNavigate } from 'react-router-dom';

function Products() {
  const navigate = useNavigate();

  const handleViewAllProducts = () => {
    navigate('/view-all-products');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Products</h1>
      <div className="flex justify-center">
        <div
          onClick={handleViewAllProducts}
          className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer max-w-sm"
        >
          <h2 className="text-xl font-semibold mb-2">View All Products</h2>
          <p className="text-gray-600">Click here to see all available products</p>
        </div>
      </div>
    </div>
  );
}

export default Products;
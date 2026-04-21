import React, { useState, useEffect } from 'react';

function ViewAllProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('vehicle');
  const [editProduct, setEditProduct] = useState(null);

  const API_URL = 'http://localhost:5000/product';

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/GetAllProducts`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ SYNC ALL PRODUCTS
  const handleSyncAll = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/Product/syncAllProducts",
        {
          method: "GET"
        }
      );

      if (!response.ok) {
        throw new Error("Sync failed");
      }

      alert("Products synced successfully!");

      // refresh list
      fetchProducts();

    } catch (err) {
      console.error(err);
      alert("Error syncing products");
    } finally {
      setLoading(false);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await fetch(`${API_URL}/DeleteProduct/${id}`, {
        method: 'DELETE'
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  // OPEN EDIT
  const handleEdit = (product) => {
    setEditProduct(product);
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditProduct({ ...editProduct, [name]: value });
  };

  // UPDATE
  const handleUpdate = async () => {
    try {
      await fetch(`${API_URL}/UpdateProduct/${editProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: editProduct.name,
          price: parseFloat(editProduct.price),
          source: editProduct.source,
          externalId: editProduct.externalId,
          type: editProduct.type
        })
      });

      alert("Updated successfully!");
      setEditProduct(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  // FILTER
  const filteredProducts = products.filter(product => {
    if (activeTab === 'vehicle') return product.type === 'Vehicle';
    if (activeTab === 'sparepart') return product.type === 'SparePart';
    return true;
  });

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-red-500 text-center">Error: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">All Products</h1>

      {/* ✅ SYNC BUTTON */}
      <div className="flex justify-center mb-4">
        <button
          onClick={handleSyncAll}
          disabled={loading}
          className={`px-6 py-2 rounded text-white ${
            loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Syncing..." : "Sync All Products"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <button
          onClick={() => setActiveTab('vehicle')}
          className={`px-6 py-2 mx-2 rounded ${activeTab === 'vehicle' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Vehicles
        </button>

        <button
          onClick={() => setActiveTab('sparepart')}
          className={`px-6 py-2 mx-2 rounded ${activeTab === 'sparepart' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Spare Parts
        </button>
      </div>

      {/* PRODUCT LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold">{product.name}</h2>

            <p className="text-green-600 font-bold mt-2">
              Rs {product.price}
            </p>

            <p className="text-gray-500">{product.type}</p>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleEdit(product)}
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(product.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT FORM */}
      {editProduct && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96">
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>

            <input
              name="name"
              value={editProduct.name}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
              placeholder="Name"
            />

            <input
              name="price"
              value={editProduct.price}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
              placeholder="Price"
            />

            <input
              name="type"
              value={editProduct.type}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
              placeholder="Type"
            />

            <div className="flex justify-between mt-4">
              <button
                onClick={handleUpdate}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Update
              </button>

              <button
                onClick={() => setEditProduct(null)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewAllProducts;
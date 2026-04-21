// filepath: d:\Assesment\FrontEnd\product-frontend\src\components\Cart.jsx
import React from 'react';
import { X } from 'lucide-react';

function Cart({ showCart, setShowCart, cart, removeItem, clearCart, totalPrice, handleCheckout }) {
  return (
    showCart && (
      <div className="fixed top-0 right-0 w-80 h-full bg-white border-l shadow-sm p-5 flex flex-col z-50">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Cart</h2>
          <button onClick={() => setShowCart(false)}>
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3">
          {cart.length === 0 ? (
            <p className="text-gray-400 text-sm">No items</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="border rounded-lg p-3">
                <h3 className="text-sm font-medium">{item.name}</h3>
                <p className="text-xs text-gray-500">Rs {item.price} × {item.qty}</p>
                <button onClick={() => removeItem(item.id)} className="text-red-500 text-xs mt-1">
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
        <div className="border-t pt-4 mt-4">
          <p className="font-semibold mb-3">Total: Rs {totalPrice.toLocaleString()}</p>
          <button onClick={clearCart} className="w-full bg-gray-200 py-2 mb-2 rounded-lg">
            Clear
          </button>
          <button onClick={handleCheckout} className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600">
            Checkout
          </button>
        </div>
      </div>
    )
  );
}

export default Cart;
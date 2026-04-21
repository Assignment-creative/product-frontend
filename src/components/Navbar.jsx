import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut } from 'lucide-react';

function Navbar({ user, showMenu, setShowMenu, cart, setShowCart, handleLogout }) {
  const navigate = useNavigate();

  const getInitials = (name) => name?.substring(0, 2).toUpperCase() || "U";

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-white border-b">
      <h1 className="text-xl font-semibold text-gray-800">DriveX</h1>
      <div className="flex items-center gap-6">
        <div onClick={() => setShowCart(true)} className="relative cursor-pointer">
          <ShoppingCart size={22} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-indigo-500 text-white text-xs px-2 rounded-full">
              {cart.length}
            </span>
          )}
        </div>
        {!user ? (
          <button onClick={() => navigate('/login')} className="text-sm text-gray-700 hover:text-indigo-600">
            Login
          </button>
        ) : (
          <div className="relative">
            <div onClick={() => setShowMenu(!showMenu)} className="w-9 h-9 bg-gray-900 text-white flex items-center justify-center rounded-full cursor-pointer text-sm">
              {getInitials(user.userName)}
            </div>
            {showMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-sm">
                <p className="text-sm px-3 py-2 border-b">{user.userName}</p>
                <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 w-full px-3 py-2 text-sm hover:bg-gray-100">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
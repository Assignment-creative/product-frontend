import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Home, Box, ShoppingCart, LogOut } from 'lucide-react';

function DashboardLayout() {

  const navigate = useNavigate();

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <Home size={18} /> },
    { label: 'Products', path: '/dashboard/products', icon: <Box size={18} /> },
    { label: 'Orders', path: '/dashboard/orders', icon: <ShoppingCart size={18} /> },
  ];

  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {
    // clear stored auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // optional: clear everything
    // localStorage.clear();

    // redirect to login page
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 text-2xl font-bold text-blue-600 border-b">
          Admin Panel
        </div>

        <ul className="flex-1 p-4 space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-200"
              >
                {item.icon}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Dashboard</h1>

          {/* ✅ LOGOUT BUTTON */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Dynamic Content */}
        <div className="p-6 overflow-auto">
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default DashboardLayout;
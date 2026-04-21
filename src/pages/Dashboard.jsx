import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { Home, Box, ShoppingCart, Users, Settings } from 'lucide-react'

function DashboardLayout() {

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: <Home size={18} /> },
    { id: 'products', label: 'Products', path: '/dashboard/products', icon: <Box size={18} /> },
    { id: 'orders', label: 'Orders', path: '/dashboard/orders', icon: <ShoppingCart size={18} /> },
    // { id: 'users', label: 'Users', path: '/dashboard/users', icon: <Users size={18} /> },
    // { id: 'settings', label: 'Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
  ]

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 text-2xl font-bold text-blue-600 border-b">
          Admin Panel
        </div>

        <ul className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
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

      {/* CONTENT */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <div className="bg-white shadow px-6 py-4">
          <h1 className="text-xl font-semibold">Dashboard</h1>
        </div>

        {/* 🔥 THIS IS IMPORTANT */}
        <div className="p-6 overflow-auto">
          <Outlet />
        </div>

      </div>
    </div>
  )
}

export default DashboardLayout
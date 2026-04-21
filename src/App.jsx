import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import DashboardLayout from './pages/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import ViewAllProducts from './pages/ViewAllProducts';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OrderPage from './pages/OrderPage';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/product/:id" element={<ProductDetail />} />

        {/* Layout Route */}
        <Route path="/dashboard" element={<DashboardLayout />}>

          {/* Default dashboard page */}
          <Route index element={<DashboardHome />} />

          {/* Products page */}
          <Route path="products" element={<ViewAllProducts />} />

          {/* Other pages */}
          <Route path="orders" element={<OrderPage />} />
          <Route path="users" element={<h2>Users Page</h2>} />
          <Route path="settings" element={<h2>Settings Page</h2>} />

        </Route>

        {/* Redirect root */}
        <Route path="/" element={<DashboardLayout />} />

      </Routes>
    </Router>
  );
}

export default App;
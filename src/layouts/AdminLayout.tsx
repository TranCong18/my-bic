// src/layouts/AdminLayout.tsx

import React from "react";
import { Link, Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4 text-xl font-bold border-b">BIC Admin</div>
        <nav className="p-4 space-y-2">
          <Link to="/admin/dashboard" className="block hover:text-blue-600">
            Dashboard
          </Link>
          <Link to="/admin/products" className="block hover:text-blue-600">
            Sản phẩm
          </Link>
          <Link to="/admin/orders" className="block hover:text-blue-600">
            Đơn hàng
          </Link>
          <Link to="/admin/users" className="block hover:text-blue-600">
            Người dùng
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1">
        {/* Header */}
        <header className="flex items-center justify-end p-4 bg-white shadow">
          <div className="text-sm text-gray-600">Admin</div>
        </header>

        {/* Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

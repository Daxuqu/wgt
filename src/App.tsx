import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { Empty } from "@/components/Empty";
import AdminLogin from "@/pages/Admin/Login";
import AdminDashboard from "@/pages/Admin/Dashboard";
import AdminProducts from "@/pages/Admin/Products";
import AdminCategories from "@/pages/Admin/Categories";
import PrivateRoute from "@/components/Admin/PrivateRoute";
import AdminProductDetail from "@/pages/Admin/ProductDetail";
import AdminVisitorRecords from "@/pages/Admin/VisitorRecords";

export default function App() {
  return (
    <Routes>
      {/* 前台路由 */}
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<div className="text-center text-xl py-10">Products Page - Coming Soon</div>} />
      <Route path="/products/:id" element={<Empty />} />
      <Route path="/about" element={<div className="text-center text-xl py-10">About Us Page - Coming Soon</div>} />
      <Route path="/contact" element={<div className="text-center text-xl py-10">Contact Page - Coming Soon</div>} />
      
      {/* 后台路由 */}
      <Route path="/admin/login" element={<AdminLogin />} />
      
      {/* 需要认证的后台路由 */}
      <Route 
        path="/admin/dashboard" 
        element={
          <PrivateRoute>
            <AdminDashboard />
          </PrivateRoute>
        } 
      />
      
      <Route 
        path="/admin/products" 
        element={
          <PrivateRoute>
            <AdminProducts />
          </PrivateRoute>
        } 
      />
      
      <Route 
        path="/admin/products/:id" 
        element={
          <PrivateRoute>
            <AdminProductDetail />
          </PrivateRoute>
        } 
      />
      
       <Route 
        path="/admin/categories" 
        element={
          <PrivateRoute>
            <AdminCategories />
          </PrivateRoute>
        } 
      />
      
      <Route 
        path="/admin/visitor-records" 
        element={
          <PrivateRoute>
            <AdminVisitorRecords />
          </PrivateRoute>
        } 
      />
    </Routes>
  );
}

import { Routes, Route, Navigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import AdminLogin from './AdminLogin';
import AdminLayout from './AdminLayout';
import Dashboard from './Dashboard';
import ProductList from './ProductList';
import ProductForm from './ProductForm';
import CategoryManagement from './CategoryManagement';
import OrderList from './OrderList';
import OrderDetail from './OrderDetail';
import CustomerList from './CustomerList';
import CouponManagement from './CouponManagement';
import ContentManagement from './ContentManagement';

function ProtectedAdminRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAdmin();
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
}

export default function AdminApp() {
  const { isAuthenticated } = useAdmin();

  return (
    <Routes>
      <Route
        path="login"
        element={
          isAuthenticated ? <Navigate to="/admin/dashboard" replace /> : <AdminLogin />
        }
      />

      <Route
        element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<ProductList />} />
        <Route path="products/new" element={<ProductForm />} />
        <Route path="products/:id" element={<ProductForm />} />
        <Route path="categories" element={<CategoryManagement />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="orders/:id" element={<OrderDetail />} />
        <Route path="customers" element={<CustomerList />} />
        <Route path="coupons" element={<CouponManagement />} />
        <Route path="content" element={<ContentManagement />} />
      </Route>

      <Route
        path="*"
        element={
          <Navigate to={isAuthenticated ? '/admin/dashboard' : '/admin/login'} replace />
        }
      />
    </Routes>
  );
}

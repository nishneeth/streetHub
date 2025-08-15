import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Layout from './components/layout/Layout';
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import SupplierDashboard from './pages/supplier/SupplierDashboard';
import VendorDashboard from './pages/vendor/VendorDashboard';
import SupplierProfile from './pages/supplier/SupplierProfile';
import Marketplace from './pages/vendor/Marketplace';
import Orders from './pages/vendor/Orders';
import Cart from './pages/vendor/Cart';
import GroupOrderList from './pages/vendor/GroupOrderList';
import GroupOrderDetail from './pages/vendor/GroupOrderDetail';
import SupplierListForGroupOrder from './pages/vendor/SupplierListForGroupOrder';
import CreateGroupOrderFromSupplier from './pages/vendor/CreateGroupOrderFromSupplier';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="auth/login" element={<Login />} />
            <Route path="auth/signup" element={<Signup />} />
            <Route
              path="supplier/dashboard"
              element={
                <ProtectedRoute userType="supplier">
                  <SupplierDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="vendor/dashboard"
              element={
                <ProtectedRoute userType="vendor">
                  <VendorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="supplier/:id"
              element={
                <ProtectedRoute userType="vendor">
                  <SupplierProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="marketplace"
              element={
                <ProtectedRoute userType="vendor">
                  <Marketplace />
                </ProtectedRoute>
              }
            />
            <Route
              path="orders"
              element={
                <ProtectedRoute userType="vendor">
                  <Orders />
                </ProtectedRoute>
              }
            />
            <Route
              path="cart"
              element={
                <ProtectedRoute userType="vendor">
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route
              path="vendor/group-orders"
              element={
                <ProtectedRoute userType="vendor">
                  <GroupOrderList />
                </ProtectedRoute>
              }
            />
            <Route
              path="vendor/group-orders/new"
              element={
                <ProtectedRoute userType="vendor">
                  <SupplierListForGroupOrder />
                </ProtectedRoute>
              }
            />
            <Route
              path="vendor/group-orders/:id"
              element={
                <ProtectedRoute userType="vendor">
                  <GroupOrderDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="vendor/group-order/create/:supplierId"
              element={
                <ProtectedRoute userType="vendor">
                  <CreateGroupOrderFromSupplier />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
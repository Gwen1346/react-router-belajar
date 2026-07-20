import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import ProdukList from '../pages/ProdukList'
import DetailProduk from '../pages/DetailProduk'
import Dashboard from '../pages/Dashboard'
import DashboardProfile from '../pages/DashboardProfile'
import DashboardSettings from '../pages/DashboardSettings'
import Login from '../pages/Login'
import ProtectedRoute from '../components/ProtectedRoute'

function AppRoutes({ isLogin, setIsLogin }) {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/produk" element={<ProdukList />} />
      <Route path="/produk/:id" element={<DetailProduk />} />
      <Route path="/login" element={<Login setIsLogin={setIsLogin} />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isLogin={isLogin}>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="profile" element={<DashboardProfile />} />
        <Route path="settings" element={<DashboardSettings />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
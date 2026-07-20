import { Link } from 'react-router-dom';

function Navbar({ isLogin }) {
  return (
    <nav>
      <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/produk">Produk</Link> | <Link to="/dashboard">Dashboard</Link> | <Link to="/login">Login</Link>
      {' '}| Status: {isLogin ? '✅ Login' : '❌ Belum Login'}
    </nav>
  );
}

export default Navbar;
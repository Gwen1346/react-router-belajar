import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ setIsLogin }) {
  const [nama, setNama] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (nama.trim() === '') return;

    setIsLogin(true);
    navigate('/dashboard');
  };

  return (
    <div>
      <h1>🔐 Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Masukkan nama kamu"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
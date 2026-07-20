import { useState } from 'react'
import Navbar from './components/Navbar'
import AppRoutes from './routes/AppRoutes'

function App() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div>
      <Navbar isLogin={isLogin} />
      <hr />
      <AppRoutes isLogin={isLogin} setIsLogin={setIsLogin} />
    </div>
  );
}

export default App;
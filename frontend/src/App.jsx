import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Calculator from './pages/Calculator';
import Context from './pages/Context';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/context" element={<Context />} />
      </Routes>
    </BrowserRouter>
  );
}

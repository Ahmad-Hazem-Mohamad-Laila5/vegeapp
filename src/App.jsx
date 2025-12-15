import React, { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import { CartProvider } from "./context/CartContext";
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Items from './pages/Items';
import Login from './components/Login';
import Signup from './components/Signup';
import Logout from './components/Logout';
import Navbar from './components/Navbar';
import NotFound from './pages/Error';
import MyOrders from './pages/MyOrders';
import Footer from './components/Footer';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(
  Boolean(localStorage.getItem('authToken'))
  )
  useEffect(() => {
    const handler = () => {
      setIsAuthenticated(Boolean(localStorage.getItem("authToken")));
    }
    window.addEventListener('authStateChanged', handler)
    return () => window.removeEventListener("authStateChanged",handler);
  },[])
  return (
    <CartProvider>
      <Navbar isAuthenticated={isAuthenticated} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/items" element={<Items />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route path="/cart" element={isAuthenticated ? <Cart /> : <Navigate replace to={'/login'} />} />
        
        {/* AUTH ROUTES */}
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/logout' element={<Logout />} />
        
        {/* FALLBACK TO HOME */}
        <Route path='*' element={<Navigate replace to={'/'}/>} />
        <Route path='/error' element={<NotFound/>} />
      </Routes>
      <Footer/>
    </CartProvider>
  );
}

export default App

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Home from './components/Home';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
          <Route path="/signin" element={<Signin onLogin={handleLogin} />} />
          <Route 
            path="/home" 
            element={user ? <Home user={user} onLogout={handleLogout} /> : <Navigate to="/signin" />} 
          />
          <Route path="/" element={<Navigate to={user ? "/home" : "/signin"} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import ScanNow from './pages/ScanNow';
import Contact from './pages/Contact';
import Login from './pages/Login';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <main>
          <Routes>
            <Route 
              path="/" 
              element={<Home isLoggedIn={isLoggedIn} user={user} onLogout={handleLogout} />} 
            />
            <Route 
              path="/home" 
              element={<Home isLoggedIn={isLoggedIn} user={user} onLogout={handleLogout} />} 
            />
            <Route 
              path="/about" 
              element={<About isLoggedIn={isLoggedIn} user={user} onLogout={handleLogout} />} 
            />
            <Route 
              path="/scan" 
              element={<ScanNow isLoggedIn={isLoggedIn} user={user} onLogout={handleLogout} />} 
            />
            <Route 
              path="/contact" 
              element={<Contact isLoggedIn={isLoggedIn} user={user} onLogout={handleLogout} />} 
            />
            <Route 
              path="/login" 
              element={<Login onLogin={handleLogin} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
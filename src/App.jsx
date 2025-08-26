import React from 'react';  
import './App.css'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ExplorerFestival from './pages/ExplorerFestival';
import CreateFestival from './pages/CreateFesival';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/explorerfestival" element={<ExplorerFestival/>} />
        <Route path="/createfestival" element={<CreateFestival />} />
       
      </Routes>
    </Router>
  );
}

export default App;
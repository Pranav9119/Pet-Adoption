// src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PetListing from './components/PetListing';
import PetDetails from './components/PetDetails';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';
import Favourites from './components/Favourites';
import Header from './components/Header';

export default function App() {
  return (
    <Router>
      <Header />
      <section className="banner">
        <div className="banner-inner">
          <h1>Find your new best friend</h1>
          <div className="inline-info">Browse, filter and adopt with confidence.</div>
        </div>
      </section>
      <Routes>
        <Route path="/" element={<Navigate to="/pets" />} />
        <Route path="/pets" element={<PetListing />} />
        <Route path="/pets/:id" element={<PetDetails />} />
        <Route path="*" element={<div>Page Not Found</div>} />
        <Route path="/register" element={<Register />} />
  <Route path="/login" element={<Login />} />
  <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </Router>
  );
}

import React from "react";
import { Route, Routes } from "react-router-dom";
import { CartProvider } from "./pages/CartContext";
import Navbar from "./pages/navbar";
import Home from "./pages/Home";
import Discounts from "./pages/Discounts";
import Games from "./pages/Games";
import SiteMap from "./pages/SiteMap";
import Sell from "./pages/Sell";
import Card from "./pages/card";
import Search from "./pages/Search";
import CartPage from "./pages/CartPage"; // CartPage import


function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/discounts" element={<Discounts />} />
        <Route path="/games" element={<Games />} />
        <Route path="/map" element={<SiteMap />} />
        <Route path="/card/:id" element={<Card />} />
        <Route path="/search" element={<Search />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/cart" element={<CartPage />} />{" "}
        {/* CartPage uchun route */}
      </Routes>
    </CartProvider>
  );
}

export default App;

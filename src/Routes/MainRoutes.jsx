import React from "react";
import { Routes, Route } from "react-router";
import ProductPage from "../Pages/ProductPage";
import ProductDetail from "../Pages/ProductDetail";
import CartPage from "../Pages/CartPage";

const MainRoutes = () => {
  return (
    <Routes>
  <Route path="/" element={<ProductPage />} />

      <Route path="/product/:id" element={<ProductDetail />} />

      <Route path="/cart" element={<CartPage />} />
    </Routes>
  );
};

export default MainRoutes;

import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import About from "../components/About";
import Service from "../components/Service";
import Product from "../components/Product";
import ProductDetails from "../components/ProductDetails";
import ServicesDetails from "../components/ServicesDetails";
import AboutDetails from "../components/AboutDetails";

const Mainroutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />}>
          <Route path="/about/details" element={<AboutDetails />} />
        </Route>

        <Route path="/service" element={<Service />} />
        <Route path="/service/detail/:name" element={<ServicesDetails />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product/detail" element={<ProductDetails />} />
      </Routes>
    </div>
  );
};

export default Mainroutes;

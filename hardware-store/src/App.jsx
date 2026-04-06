import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";

import {fetchProducts} from "./services/ProductsService.js";
import {useEffect, useState} from "react";
import SearchPage from "./pages/SearchPage.jsx";
import SearchedProductDetails from "./components/SearchedProductDetails.jsx";



function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  const [searchedProducts, setSearchedProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const data = await fetchProducts();
      setProducts(data);
    }
    loadProducts();
  }, []);


  return (
    <>
      <BrowserRouter>
        <Navbar query={query} setQuery={setQuery} />
        <Routes>
          <Route path="/"  element={<Home products={products} />} />
          <Route path="/product/:id" element={<ProductDetails products={products} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/search" element={<SearchPage searchedProducts={searchedProducts} setSearchedProducts={setSearchedProducts} />} />
          <Route path="/search/:id" element={<SearchedProductDetails searchedProducts={searchedProducts} />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

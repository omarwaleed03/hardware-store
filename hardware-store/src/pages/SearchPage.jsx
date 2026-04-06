import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchProducts } from "../services/ProductsService";
import SearchedProduct from "../components/SearchedProduct.jsx";

import './SearchPage.css'

function SearchPage({searchedProducts, setSearchedProducts}) {
    const location = useLocation();

    const query = new URLSearchParams(location.search).get("q");

    useEffect(() => {
        async function load() {
            const data = await fetchProducts(query);
            setSearchedProducts(data);
        }
        if (query) load();
    }, [query]);

    return (
        <div className="search-page">
            <div className="search-container">

                <h2 className="search-title">
                    Results for: <span>{query}</span>
                </h2>

                <div className="search-results">
                    {searchedProducts.map((product, index) => (
                        <SearchedProduct key={index} product={product} />
                    ))}
                </div>

            </div>
        </div>
    );
}

export default SearchPage;
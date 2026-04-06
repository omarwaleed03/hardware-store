import {useNavigate, useParams} from "react-router-dom";
import "./SearchedProductDetails.css";
import {useCart} from "../context/CartContext.jsx";

function SearchedProductDetails({ searchedProducts }) {
    const { id } = useParams();
    const {addToCart} = useCart();

    const navigate = useNavigate();

    const product = searchedProducts.find(product => product.product_id === id);

    if (!product) {
        return <h2 style={{ padding: "20px" }}>Product not found</h2>;
    }

    function handleBuy() {
        addToCart(product);
        navigate("/cart");
    }

    return (
        <div className="searched-details-page">
            <div className="searched-details-container">

                <div className="searched-details-image">
                    <img
                        src={product.product_photos[0]}
                        alt={product.product_title}
                    />
                </div>

                <div className="searched-details-info">
                    <h1>{product.product_title}</h1>

                    <p className="price">{product.product_price}</p>

                    <button className="buy-btn" onClick={handleBuy}>Buy</button>
                </div>

            </div>
        </div>
    );
}

export default SearchedProductDetails;
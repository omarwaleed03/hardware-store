import {Link, useParams} from 'react-router-dom';
import {useCart} from "../context/CartContext.jsx";

import './ProductDetails.css'

function ProductDetails({products}) {


    const { addToCart } = useCart();

    function handleAddToCart() {
        addToCart(product);
    }

    return (
        <div className="product-details-page">
            <div className="product-details-container">

                <div className="product-image">
                    <img src={product.product_photos[0]} alt={product.product_title} />
                </div>

                <div className="product-info">
                    <h1>{product.product_title}</h1>
                    {product.typical_price_range ? <p className="price">{product.typical_price_range[0]}</p> : <p className="price">Unknown Price</p>}

                    <button onClick={handleAddToCart} className="add-btn">
                        Add To Cart
                    </button>
                </div>

            </div>
        </div>
    )
}

export default ProductDetails;
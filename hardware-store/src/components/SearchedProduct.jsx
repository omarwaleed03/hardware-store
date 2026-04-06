import "./SearchedProduct.css";
import {Link} from "react-router-dom";

function SearchedProduct({ product }) {
    return (
        <div className="searched-product">

            <div className="searched-product__image">
                <img
                    src={product.product_photos[0]}
                    alt={product.product_title}
                />
            </div>

            <div className="searched-product__info">
                <h3>{product.product_title}</h3>

                <p className="searched-product__price">
                    {product.typical_price_range ? product.typical_price_range[0] : "Unkown Price"}
                </p>

                <Link to={`/search/${product.product_id}`}>
                    <button className="view-btn">View</button>
                </Link>
            </div>

        </div>
    );
}

export default SearchedProduct;
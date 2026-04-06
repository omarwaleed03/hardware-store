import {Link} from "react-router-dom";

import './Product.css'

function Product({product}) {
    return (
        <div className="product">
            <img src={product.product_photos[0]} alt={product.product_title} />

            <div className="product-info">
                <h3>{product.product_title}</h3>
                {product.typical_price_range ? <p className="price">{product.typical_price_range[0]}</p> : <p className="price">Unknown Price</p>}

                <Link to={`/product/${product.product_id}`}>
                    <button className="view-btn">View</button>
                </Link>
            </div>
        </div>
    )
}

export default Product
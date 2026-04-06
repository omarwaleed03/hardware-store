import {useCart} from "../context/CartContext.jsx";
import Product from "../components/Product.jsx";

import './Cart.css'

function Cart() {
    const { cart } = useCart();

    return (
        <div className="cart-page">
            <div className="cart-container">

                <div className="cart-left">
                    <h2>Your Shopping Cart</h2>

                    {cart.length === 0 ? (
                        <p>Your cart is empty</p>
                    ) : (
                        cart.map((product) => (
                            <div key={product.product_id} className="cart-item">
                                <img src={product.product_photos[0]} alt={product.product_title} />

                                <div className="cart-item-info">
                                    <h3>{product.product_title}</h3>
                                    {product.typical_price_range ? <p className="price">{product.typical_price_range[0]}</p> : <p className="price">Unknown Price</p>}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-right">
                    <h3>Subtotal</h3>
                    <p>
                        {cart.reduce((total, product) => product.typical_price_range[0] ? total + Number(product.typical_price_range[0]) : 0, 0)} USD
                    </p>

                    <button className="checkout-btn">Proceed to Checkout</button>
                </div>

            </div>
        </div>
    )
}

export default Cart;
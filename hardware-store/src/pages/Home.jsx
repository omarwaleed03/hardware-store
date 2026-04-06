import Product from "../components/Product.jsx";

import './Home.css'
import Hero from "../components/Hero.jsx";


function Home({products}) {


    return (
        <div className="homepage">
            <div className="home-container">
                <Hero />
                <div className="products">
                    {products.map((product) => (
                        <Product key={product.product_id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Home;
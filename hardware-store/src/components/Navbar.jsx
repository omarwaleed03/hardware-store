import {Link, useNavigate} from "react-router-dom";

import './Navbar.css'

function Navbar({query, setQuery}) {
    const navigate = useNavigate();

    function handleSearch(e){
        e.preventDefault()
        if (query.trim().length > 0){
            navigate("/search?q="+query);
        }
    }

    return (
        <nav className="navbar">
            <div className="navbar__left">
                <Link to="/" className="logo">
                    <h1>TechStore</h1>
                </Link>
            </div>

            <div className="navbar__center">
                <form onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Search for products..."
                        className="search"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                    />
                </form>
            </div>

            <div className="navbar__right">
                <Link to="/" className="nav-item">
                    <span className="bold">Home</span>
                </Link>

                <Link to="/" className="nav-item">
                    <span className="bold">Orders</span>
                </Link>

                <Link to="/cart" className="cart">
                    🛒 Cart
                </Link>
            </div>
        </nav>
    )
}

export default Navbar;
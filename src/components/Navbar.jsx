import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useUser } from '../context/UserContext'
import { formatNumber } from '../utils/formatNumber'

const Navbar = () => {
    const { total } = useCart()
    const { token, logout } = useUser()

    return (
        <nav className="navbar navbar-dark bg-dark px-3">
            <div className="d-flex align-items-center gap-2">
                <span className="navbar-brand mb-0 h1">Pizzería Mamma Mía!</span>

                <Link to="/" className="btn btn-outline-light">🍕 Home</Link>

                {token ? (
                    <>
                        <Link to="/profile" className="btn btn-outline-light">🔓 Profile</Link>
                        <button className="btn btn-outline-light" onClick={logout}>🔒 Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-outline-light">🔐 Login</Link>
                        <Link to="/register" className="btn btn-outline-light">🔐 Register</Link>
                    </>
                )}
            </div>

            <Link to="/cart" className="btn btn-outline-info">
                🛒 Total: ${formatNumber(total)}
            </Link>
        </nav>
    )
}

export default Navbar

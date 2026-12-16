import { Link } from 'react-router-dom'

const NotFound = () => {
    return (
        <div className="container my-5 text-center">
            <div style={{ fontSize: '5rem' }}>🍕</div>
            <h1 className="display-3 fw-bold">404</h1>
            <p className="lead">¡Ups! A esta página se la comieron: no existe.</p>
            <Link to="/" className="btn btn-dark">Volver al inicio</Link>
        </div>
    )
}

export default NotFound

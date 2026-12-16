import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatNumber } from '../utils/formatNumber'

const Pizza = () => {
    const { addToCart } = useCart()
    const { id } = useParams()
    const [pizza, setPizza] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        const getPizza = async () => {
            try {
                setError('')
                setPizza(null)
                const res = await fetch(`http://localhost:5000/api/pizzas/${id}`)
                if (res.status === 404) {
                    setError('Esa pizza no existe.')
                    return
                }
                if (!res.ok) throw new Error('Error en la respuesta de la API')
                const data = await res.json()
                setPizza(data)
            } catch {
                setError('No se pudo cargar la pizza. ¿Está levantado el backend (npm start)?')
            }
        }

        getPizza()
    }, [id])

    if (error) {
        return <div className="container my-5 alert alert-danger">{error}</div>
    }

    if (!pizza) {
        return <div className="container my-5">Cargando...</div>
    }

    return (
        <div className="container my-5">
            <div className="card shadow-sm">
                <div className="row g-0">
                    <div className="col-12 col-md-5">
                        <img src={pizza.img} alt={pizza.name} className="img-fluid rounded-start w-100" />
                    </div>

                    <div className="col-12 col-md-7">
                        <div className="card-body">
                            <h2 className="card-title text-capitalize">Pizza {pizza.name}</h2>
                            <hr />
                            <p className="card-text">{pizza.desc}</p>

                            <h5>Ingredientes:</h5>
                            <ul>
                                {pizza.ingredients.map((ingredient) => (
                                    <li key={ingredient}>🍕 {ingredient}</li>
                                ))}
                            </ul>

                            <div className="d-flex justify-content-between align-items-center">
                                <h4 className="mb-0">Precio: ${formatNumber(pizza.price)}</h4>
                                <button
                                    className="btn btn-dark"
                                    onClick={() => addToCart(pizza)}
                                >
                                    Añadir 🛒
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Pizza

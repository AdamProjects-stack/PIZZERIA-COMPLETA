import { useEffect, useState } from 'react'
import Header from '../components/Header'
import CardPizza from '../components/CardPizza'

const Home = () => {
    const [pizzas, setPizzas] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        const getPizzas = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/pizzas')
                if (!res.ok) throw new Error('Error en la respuesta de la API')
                const data = await res.json()
                setPizzas(data)
            } catch {
                setError('No se pudieron cargar las pizzas. ¿Está levantado el backend (npm start)?')
            }
        }

        getPizzas()
    }, [])

    return (
        <>
            <Header />

            <main className="container my-4">
                {error && <div className="alert alert-danger">{error}</div>}

                <div className="row g-4">
                    {pizzas.map((pizza) => (
                        <div className="col-12 col-md-4" key={pizza.id}>
                            <CardPizza
                                id={pizza.id}
                                name={pizza.name}
                                price={pizza.price}
                                ingredients={pizza.ingredients}
                                img={pizza.img}
                            />
                        </div>
                    ))}
                </div>
            </main>
        </>
    )
}

export default Home

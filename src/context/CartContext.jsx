import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

// Hook para consumir el contexto desde cualquier componente
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    // Agrega una pizza al carrito; si ya está, suma 1 a su cantidad
    const addToCart = (pizza) => {
        const exists = cart.find((item) => item.id === pizza.id)

        if (exists) {
            setCart(cart.map((item) =>
                item.id === pizza.id ? { ...item, count: item.count + 1 } : item
            ))
        } else {
            setCart([
                ...cart,
                { id: pizza.id, name: pizza.name, price: pizza.price, img: pizza.img, count: 1 },
            ])
        }
    }

    // amount es 1 para sumar y -1 para restar; si la cantidad llega a 0 se elimina
    const changeCount = (id, amount) => {
        setCart(
            cart
                .map((item) => (item.id === id ? { ...item, count: item.count + amount } : item))
                .filter((item) => item.count > 0)
        )
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.count, 0)

    return (
        <CartContext.Provider value={{ cart, addToCart, changeCount, total }}>
            {children}
        </CartContext.Provider>
    )
}

import { createContext, useContext, useState } from 'react'

const UserContext = createContext()

// Hook para consumir el contexto desde cualquier componente
// eslint-disable-next-line react-refresh/only-export-components
export const useUser = () => useContext(UserContext)

export const UserProvider = ({ children }) => {
    // Token simulado: por defecto en true (usuario con sesión iniciada)
    const [token, setToken] = useState(true)

    const logout = () => setToken(false)

    return (
        <UserContext.Provider value={{ token, logout }}>
            {children}
        </UserContext.Provider>
    )
}

import { createContext, useContext, useState } from 'react';
import { jwtDecode } from 'jwt-decode'; // ✅ Correct import

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token); // ✅ Use jwtDecode
                return { email: decoded.email, username: decoded.username, userId: decoded.userId, token };
            } catch (error) {
                console.error("Invalid token", error);
                return null;
            }
        }
        return null;
    });

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [role,setRole]=useState(null)
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function checkAuth() {
            try {``
                const response = await axios.get(
                    "http://localhost:5000//api/auth/me",
                    { withCredentials: true }
                );

                setUser(response.data.username);
                setRole(response.data.role);

            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        checkAuth();

    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, loading, role, setRole }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
import {useState} from "react";
import {jwtDecode} from "jwt-decode";
import {AuthContext} from "./AuthContext.jsx";

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(()=>localStorage.getItem("token"));

    const [user, setUser] = useState(()=>{
        const token = localStorage.getItem("token");
        if(token) {
            try {
                const decoded = jwtDecode(token);
                return JSON.stringify(decoded);
            } catch (e) {
                console.error("Error al momento de decodificar el toke: ", e);
                localStorage.removeItem("token");
                return null;
            }
        }
        return null;
    });

    const login = (newToken) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
        try {
            const decoded = jwtDecode(newToken);
            setUser(JSON.stringify(decoded));
        } catch (e) {
            console.error("Error al decodificar el token en login:", e);
            setUser(null);
        }
    }

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{token,user,logout,login}}>
            {children}
        </AuthContext.Provider>
    )
}

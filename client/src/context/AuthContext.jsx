import { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {
            setLoading(false);
            return;
        }

        api.get("/auth/me")
            .then((response) => {
                setUser(response.data.data.user);
            })
            .catch(() => {
                localStorage.removeItem("token");
                setUser(null);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    const login = async (email, password) => {

        const response = await api.post("/auth/login", {
            email,
            password
        });

        const { user, token } = response.data.data;

        localStorage.setItem("token", token);
        setUser(user);

        return user;
    };

    const register = async (name, email, password) => {

        const response = await api.post("/auth/register", {
            name,
            email,
            password
        });

        const { user, token } = response.data.data;

        localStorage.setItem("token", token);
        setUser(user);

        return user;
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
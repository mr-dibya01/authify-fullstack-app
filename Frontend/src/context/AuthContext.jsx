import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"


export const AuthContext = createContext();

const baseUrl = import.meta.env.VITE_SERVER_URL;

// console.log("baseUrl:", baseUrl);

 
const AuthContextProvider = (props) => {
    const navigate = useNavigate();


    let [token, setToken] = useState(() => {
        return localStorage.getItem("token") || "";
    });

    useEffect(() => {
        if(token){
            localStorage.setItem('token',token);
        } else {
            localStorage.removeItem("token");
        }
    },[token]);

    const value = {
        token, setToken,
        baseUrl,
        navigate,
    }

    return(
        <AuthContext.Provider value={ value }>
            {props.children}
        </AuthContext.Provider>
    );
};

export default AuthContextProvider;
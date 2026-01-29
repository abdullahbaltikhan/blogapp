import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authLoaded, setAuthloaded] = useState(false);
    const [userName, setUserName] = useState('')
    // const [userName, setUserName] = useState(localStorage.getItem("username") || "")
    const [userid, setUserid] = useState(localStorage.getItem('userid') || "")


    useEffect(()=>{

        const token = localStorage.getItem('token');
        const username = localStorage.getItem('username');
        const userid = localStorage.getItem('userid');

        if (token) {
            setIsAuthenticated(true); 
            setUserName(username);           
        }        

        setAuthloaded(true);

    },[])


    return (
        <AuthContext.Provider value={{isAuthenticated, setIsAuthenticated, authLoaded, userName, userid }}>
            {children}
        </AuthContext.Provider>
    );

};
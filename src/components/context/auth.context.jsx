import { createContext, useState } from "react";
export const AuthContext = createContext({
    email: "",
    password: "",
    fullName: "",
    role: "",
    avatar: "",
    id: "",

});

export const AuthWrapper = (props) => {
    const [user, setUser] = useState({
        email: "",
        password: "",
        fullName: "",
        role: "",
        avatar: "",
        id: "",
    });
    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {props.children}
        </AuthContext.Provider>
    )
}
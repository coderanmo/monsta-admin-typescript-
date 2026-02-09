import { createContext, useEffect, useState } from "react"
import type { loginData } from "../types/loginTypes"
import Cookies from 'js-cookie'

interface MainContextType {
    login: loginData | null;
    setLogin: React.Dispatch<React.SetStateAction<loginData | null>>;
}

export let loginContext = createContext<MainContextType | null>(null)

export default function MainContext({ children }: { children: React.ReactNode }) {
    const getInitialLogin = (): loginData | null => {
        const token = Cookies.get("token");
        const name = Cookies.get("name");
        const email = Cookies.get("email");
        if (token && name && email) {
            return {
                adminToken: token,
                adminName: name,
                adminEmail: email
            };
        }
        return null;
    }

    let [login, setLogin] = useState<loginData | null>(getInitialLogin())

    let obj = {
        login,
        setLogin
    }

    useEffect(() => {
        if (login) {
            Cookies.set('token', login.adminToken)
            Cookies.set('name', login.adminName)
            Cookies.set('email', login.adminEmail)
        } else {
            Cookies.remove('token')
            Cookies.remove('name')
            Cookies.remove('email')
        }
    }, [login])


    return (
        <loginContext.Provider value={obj}>
            {children}
        </loginContext.Provider>
    )
}                   
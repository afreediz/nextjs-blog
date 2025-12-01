"use client";

import { createContext, useContext, useState, ReactNode } from 'react'
import React from 'react'
import { User } from '../types/general'

interface authContext {
    user: User|null,
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

export const userContext = createContext<authContext>({
    user: null,
    setUser: () => {throw Error("Not implemented yet")}
})

export const UserContextProvider = ({children}: {children: ReactNode}) => {
    const [user, setUser] = useState<User | null>({id:1, name:'afreedi'})
    return (
        <userContext.Provider value={{user, setUser}}>
            {children}
        </userContext.Provider>
    )
}

export const useAuth = () => useContext(userContext)

export default UserContextProvider
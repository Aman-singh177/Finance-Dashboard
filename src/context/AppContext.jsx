import React, { useState } from 'react'
import { createContext } from 'react';
import data from '../dataset/dataset';

export const AppContext = createContext();

const AppContextProvider = ({children}) => {
    const [showDarkMode, setShowDarkMode] = useState(false);
    const [active, setActive] = useState('');
    const [userdata, setUserdata] = useState(data);
    
    const value = {
        showDarkMode,
        setShowDarkMode,
        active,
        setActive,
        userdata,
        setUserdata
    }
    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}

export default AppContextProvider


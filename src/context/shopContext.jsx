/* eslint-disable react-refresh/only-export-components */

import { createContext, useReducer } from "react";
import reducer, { initialState } from "../reducer/shopReducer";

export const ShopContext = createContext();

export const ShopProvider = ({children}) => {
    const [state, dispatch] = useReducer(reducer, initialState); 

    return (
        <ShopContext.Provider value={{ state, dispatch }}>
            {children}
        </ShopContext.Provider>
    );
}

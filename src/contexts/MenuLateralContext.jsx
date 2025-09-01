import { createContext, useContext } from "react";

export const MenuLateralContext = createContext({});

export const useMenuLateralContext = () => {
    return useContext(MenuLateralContext);
};

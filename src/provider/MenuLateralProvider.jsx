import { useCallback, useState } from "react";
import { MenuLateralContext } from "../contexts/MenuLateralContext";

export const MenuLateralProvider = ({ children }) => {
    const [DrawerAberto, setDrawerAberto] = useState(false);

    const togleDrawerAberto = useCallback(() => {
        setDrawerAberto(oldDrawerAberto => !oldDrawerAberto);
    }, []);

    return (
        <MenuLateralContext.Provider value={{ DrawerAberto, togleDrawerAberto }}>
            {children}
        </MenuLateralContext.Provider>
    );
};

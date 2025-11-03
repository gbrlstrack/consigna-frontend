import { useLocation } from "react-router-dom";
import { MenuLateral } from "../components/MenuLateral";

export function AppLayout({ children }) {
    const location = useLocation();
    const esconderMenu = location.pathname === "/login" || location.pathname === "/esqueci-senha";

    return (
        <>
            {!esconderMenu ? (
                <MenuLateral>{children}</MenuLateral>
            ) : (
                children
            )}
        </>
    );
}

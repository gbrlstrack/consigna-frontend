import { useTheme, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

export function MenuItem({ label, icone, para, onClick }) {

    const tema = useTheme();
    const marginItems = '7px';
    const rotaAtual = useLocation();
    const selecionado = rotaAtual.pathname === para;

    return (
        <ListItemButton sx={{ marginBottom: marginItems, backgroundColor: selecionado ? tema.palette.corPrimaria : undefined, '&:hover': {
                    backgroundColor: selecionado ? tema.palette.corPrimaria : undefined
                } }} component={Link} to={para} onClick={onClick}>

            <ListItemIcon sx={{ color: tema.palette.corTextoLateral, marginLeft: '6px' }}>
                {icone}
            </ListItemIcon>

            <ListItemText primary={label} sx={{ '& .MuiListItemText-primary': { fontWeight: 'bold !important' } }} />

        </ListItemButton>
    );
}

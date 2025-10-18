import { Box,Typography } from "@mui/material";
import { useTheme } from "@emotion/react";

export default function LabelComInputVariante ({label, obrigatorio, children}) {

    const tema = useTheme();

    return(
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.2 }}>

            <Typography sx={{ fontWeight: 400, fontSize: { xs: '20px', sm: '24px' }, color: tema.palette.corTextoSegundario }}>
                {label}{obrigatorio && '*'}
            </Typography>

            {children}
        </Box>
    )
}
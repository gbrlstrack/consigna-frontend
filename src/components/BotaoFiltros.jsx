import { IconButton, Tooltip } from "@mui/material";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import {useTheme} from "@mui/material";

export const BotaoFiltros = ({ onClick }) => {

const tema = useTheme();

  return (
    <Tooltip title="Filtros">
      <IconButton
        color={tema.palette.corSegundaria}
        onClick={onClick}
        sx={{
            backgroundColor: tema.palette.corTextoLateral,
            color: tema.palette.corTextoSegundario,
            borderRadius: '3px',
            border: `1px solid ${tema.palette.corBotaoSalvar}`,
            '&:hover': {
                backgroundColor: tema.palette.corBotaoSalvar,
                fontWeight: 'bold',
                color:tema.palette.corTextoLateral
            },
        }}
      >
        <FilterAltOutlinedIcon />
      </IconButton>
    </Tooltip>
  );
};

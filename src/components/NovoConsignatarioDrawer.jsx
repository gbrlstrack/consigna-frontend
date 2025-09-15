import { useState } from "react";
import {
  Drawer,
  Typography,
  Box,
  ToggleButton,
  ToggleButtonGroup,
  useMediaQuery, useTheme,
} from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import { InputVariante } from "./InputVariante";

export default function NovoConsignatarioDrawer({ open, onClose, onSave }) {

  const [tipoPessoa, setTipoPessoa] = useState(null);
  const [nome, setNome] = useState('');
  const [cpf_cnpj, setCpfCnpj] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const tema = useTheme();

  const isSmallScreen = useMediaQuery('(max-width:600px)');


  const handleTipoPessoa = (event, newTipo) => {
    if (newTipo !== null) setTipoPessoa(newTipo);
  };

  const resetForm = () => {
    setNome('');
    setCpfCnpj('');
    setTelefone('');
    setEmail('');
    setTipoPessoa(null);
  };

  const handleSalvar = () => {
    const novo = {
      nome,
      cpf_cnpj,
      telefone,
      email,
      tipoPessoa
    };

    if (onSave) {
      onSave(novo);
    }

    resetForm();
    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: isSmallScreen ? '90vw' : '600px',
          height: '1024px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        
        <Box
          sx={{
            padding: 3,
            flex: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 3
          }}
        >
          <Typography
            sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: tema.palette.corTextoPrimario }}
          >
            NOVO CONSIGNATÁRIO
          </Typography>

          <Typography
            sx={{ fontWeight: "400", fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}
          >
            Dados principais
          </Typography>
          
          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>       
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
            Nome completo
          </Typography>
          <InputVariante
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: tema.palette.corPrimaria
              }
            }}
          />
          </Box>  

          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>  
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
            Pessoa física ou jurídica?
          </Typography>

          <ToggleButtonGroup
            value={tipoPessoa}
            exclusive
            onChange={handleTipoPessoa}
            sx={{ display: 'flex', flexDirection:'row', gap: '4vh' }}
          >
            <ToggleButton
              value="fisica"
              sx={{
                width: '147px',
                height: '45px',
                fontSize: isSmallScreen ? '20px' : '24px',
                textTransform: "none",
                border: '1px solid #02732A',
                backgroundColor: tema.palette.corTextoLateral,
                color: tema.palette.corTextoSegundario,
                '&.Mui-selected': {
                  backgroundColor: tema.palette.corPrimaria,
                  color: tema.palette.corTextoLateral,
                  '&:hover': { backgroundColor: tema.palette.corPrimaria }
                }
              }}
            >
              Física
            </ToggleButton>

            <ToggleButton
              value="juridica"
              sx={{
                width: '147px',
                height: '45px',
                fontSize: isSmallScreen ? '20px' : '24px',
                textTransform: "none",
                border: '1px solid #02732A',
                backgroundColor: tema.palette.corTextoLateral,
                color: tema.palette.corTextoSegundario,
                '&.Mui-selected': {
                  backgroundColor: tema.palette.corPrimaria,
                  color: tema.palette.corTextoLateral,
                  '&:hover': { backgroundColor: tema.palette.corPrimaria }
                }
              }}
            >
              Jurídica
            </ToggleButton>
          </ToggleButtonGroup>
          </Box>

          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>  
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
            CPF/CNPJ
          </Typography>
          <InputVariante
            value={cpf_cnpj}
            onChange={(e) => setCpfCnpj(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: tema.palette.corPrimaria
              }
            }}
          />
        </Box>

          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>          
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
            Telefone
          </Typography>
          <InputVariante
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: tema.palette.corPrimaria
              }
            }}
          />
        </Box>

          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>          
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
            E-mail
          </Typography>
          <InputVariante
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: tema.palette.corPrimaria
              }
            }}
          />
        </Box>

        </Box>

        <Box sx={{ display: 'flex', gap: 2, padding: 3, borderTop: '1px solid #ddd' }}>
          <BotaoVariante variacaoBotao={'botaoSalvar'} onClick={() => {handleSalvar(); onClose(); }}>Salvar</BotaoVariante>
          <BotaoVariante variacaoBotao={'botaoCancelar'} onClick={() => { resetForm(); onClose(); }}>Cancelar</BotaoVariante>
        </Box>
      </Box>
    </Drawer>
  );
}

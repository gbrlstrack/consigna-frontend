import { useState } from "react";
import {
  Drawer,
  Typography,
  Box,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Button,
  useMediaQuery
} from "@mui/material";

export default function NovoConsignatarioDrawer({ open, onClose, onSave }) {
  // Estados dos campos
  const [tipoPessoa, setTipoPessoa] = useState(null);
  const [nome, setNome] = useState('');
  const [cpf_cnpj, setCpfCnpj] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');

  const isSmallScreen = useMediaQuery('(max-width:600px)');

  // Funções de controle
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
          fontFamily: "Poppins, sans-serif",
        }}
      >
        {/* Conteúdo rolável */}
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
            sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: "#755501" }}
          >
            NOVO CONSIGNATÁRIO
          </Typography>

          <Typography
            sx={{ fontWeight: "400", fontSize: isSmallScreen ? '24px' : '32px', color: "#755501" }}
          >
            Dados principais
          </Typography>

          {/* Nome */}
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: "#000000" }}>
            Nome completo
          </Typography>
          <TextField
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: "#02732A"
              }
            }}
          />

          {/* Tipo Pessoa */}
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: "#000000" }}>
            Pessoa física ou jurídica?
          </Typography>
          <ToggleButtonGroup
            value={tipoPessoa}
            exclusive
            onChange={handleTipoPessoa}
            sx={{ display: 'flex', gap: 2 }}
          >
            <ToggleButton
              value="fisica"
              sx={{
                width: '147px',
                height: '45px',
                fontSize: isSmallScreen ? '20px' : '24px',
                textTransform: "none",
                border: '1px solid #02732A',
                backgroundColor: "#FFFFFF",
                color: "#000000",
                '&.Mui-selected': {
                  backgroundColor: "#02732A",
                  color: "#FFFFFF",
                  '&:hover': { backgroundColor: "#02732A" }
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
                backgroundColor: "#FFFFFF",
                color: "#000000",
                '&.Mui-selected': {
                  backgroundColor: "#02732A",
                  color: "#FFFFFF",
                  '&:hover': { backgroundColor: "#02732A" }
                }
              }}
            >
              Jurídica
            </ToggleButton>
          </ToggleButtonGroup>

          {/* CPF/CNPJ */}
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: "#000000" }}>
            CPF/CNPJ
          </Typography>
          <TextField
            value={cpf_cnpj}
            onChange={(e) => setCpfCnpj(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: "#02732A"
              }
            }}
          />

          {/* Telefone */}
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: "#000000" }}>
            Telefone
          </Typography>
          <TextField
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: "#02732A"
              }
            }}
          />

          {/* E-mail */}
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: "#000000" }}>
            E-mail
          </Typography>
          <TextField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: "#02732A"
              }
            }}
          />
        </Box>

        {/* Botões */}
        <Box sx={{ display: 'flex', gap: 2, padding: 3, borderTop: '1px solid #ddd' }}>
          <Button
            sx={{
              width: '147px',
              height: '45px',
              fontSize: isSmallScreen ? '20px' : '24px',
              backgroundColor: "#02732A",
              color: "#FFFFFF",
              '&:hover': { backgroundColor: "#025F23" }
            }}
            variant="contained"
            onClick={handleSalvar}
          >
            Salvar
          </Button>

          <Button
            sx={{
              width: '147px',
              height: '45px',
              fontSize: isSmallScreen ? '20px' : '24px',
              backgroundColor: "#FFFFFF",
              color: "#FF0000",
              border: "2px solid #FF0000",
              '&:hover': { backgroundColor: "#FFE5E5" }
            }}
            variant="outlined"
            onClick={() => { resetForm(); onClose(); }}
          >
            Cancelar
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}

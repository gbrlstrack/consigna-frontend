import { useState } from "react";
import {
  Drawer,
  Typography,
  Box,
  TextField,
  Button,
  useMediaQuery, useTheme,
} from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";

export default function CadastroPecasDrawer({ open, onClose, onSave }) {

  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [palavras_chave, setPalavrasChave] = useState('');
  const [codigo_de_barras, setCodigoDeBarras] = useState('');
  const [valor_solicitado, setValorSolicitado] = useState('');
  const [margem_lucro, setMargemLucro] = useState('');
  const [valor_de_venda, setValorDeVenda] = useState('');
  const [valor_minimo, setValorMinimo] = useState('');
  const tema = useTheme();

  const isSmallScreen = useMediaQuery('(max-width:600px)');

  const resetForm = () => {
    setNome('');
    setCategoria('');
    setQuantidade('');
    setPalavrasChave('');
    setCodigoDeBarras('');
    setValorSolicitado('');
    setMargemLucro('');
    setValorDeVenda('');
    setValorMinimo('');
  };

  const handleSalvar = () => {
    const novo = {
      nome,
      categoria,
      quantidade,
      palavras_chave,
      codigo_de_barras,
      valor_solicitado,
      margem_lucro,
      valor_de_venda,
      valor_minimo,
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
            sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: tema.palette.corTextoPrimario }}
          >
            CADASTRO DE PEÇAS
          </Typography>

          <Typography
            sx={{ fontWeight: "400", fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}
          >
            Informações Gerais
          </Typography>

          {/* Descrição */}
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
            Descrição
          </Typography>
          <TextField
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

          <Box sx={{ display: "flex", gap: 2 }}>
            {/* Categoria */}
            <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
                Categoria
              </Typography>
              <TextField
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                variant="outlined"
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root fieldset": {
                    borderColor: tema.palette.corPrimaria
                  }
                }}
              />
            </Box>

            {/* Quantidade */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
                QTD
              </Typography>
              <TextField
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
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

          {/* Palavras chave */}
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
            Palavras chave
          </Typography>
          <TextField
            value={palavras_chave}
            onChange={(e) => setPalavrasChave(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: tema.palette.corPrimaria
              }
            }}
          />

          {/* Códigos de Barra */}
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
            Códigos de Barras
          </Typography>
          <TextField
            value={codigo_de_barras}
            onChange={(e) => setCodigoDeBarras(e.target.value)}
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: tema.palette.corPrimaria
              }
            }}
          />

          <Typography
            sx={{ fontWeight: "400", fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}
          >
            Informações de valor
          </Typography>

          {/* Valor repasse + Margem Lucro lado a lado */}
          <Box sx={{ display: "flex", gap: 2 }}>
            {/* Valor repasse */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
                Valor repasse
              </Typography>
              <TextField
                value={valor_solicitado}
                onChange={(e) => setValorSolicitado(e.target.value)}
                variant="outlined"
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root fieldset": {
                    borderColor: tema.palette.corPrimaria
                  }
                }}
              />
            </Box>

            {/* Margem Lucro */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
                Margem Lucro
              </Typography>
              <TextField
                value={margem_lucro}
                onChange={(e) => setMargemLucro(e.target.value)}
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

          <Box sx={{ display: "flex", gap: 2 }}>
            {/* Valor de Venda */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
                Valor de Venda
              </Typography>
              <TextField
                value={valor_de_venda}
                onChange={(e) => setValorDeVenda(e.target.value)}
                variant="outlined"
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root fieldset": {
                    borderColor: tema.palette.corPrimaria
                  }
                }}
              />
            </Box>

            {/* Valor mínimo */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>
                Valor mínimo
              </Typography>
              <TextField
                value={valor_minimo}
                onChange={(e) => setValorMinimo(e.target.value)}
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
        </Box>

        {/* Botões */}
        <Box sx={{ display: 'flex', gap: 2, padding: 3, borderTop: '1px solid #ddd' }}>
          <Button
            sx={{
              width: '147px',
              height: '45px',
              fontSize: isSmallScreen ? '20px' : '24px',
              backgroundColor: tema.palette.corPrimaria,
              color: tema.palette.corTextoLateral,
              '&:hover': { backgroundColor: "#025F23" }
            }}
            variant="contained"
            onClick={handleSalvar}
          >
            Salvar
          </Button>

          <BotaoVariante variacaoBotao={'botaoCancelar'} onClick={() => { resetForm(); onClose(); }}>Cancelar</BotaoVariante>
        </Box>
      </Box>
    </Drawer>
  );
}

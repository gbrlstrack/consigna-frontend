import { useState, useEffect } from "react";
import {Drawer, Typography, Box, ToggleButton, ToggleButtonGroup,useMediaQuery, useTheme,} from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import { InputVariante } from "./InputVariante";
import { validarDocumento, validarEmail, validarNome, validarTelefone } from "../utils/validacoes";
import { aplicarMascaraCNPJ, aplicarMascaraTelefone, aplicarMascaraCPF, removerMascara } from "../utils/mascaras";
import { editarConsignatario } from "../services/consignatario";
import { ModalErro } from "./ModalErro";

export default function EditarConsignatarioDrawer({ open, onClose, onSave, consignatario }) {

  const [tipoDocumento, setTipoDocumento] = useState('cpf');
  const [nome, setNome] = useState('');
  const [erros, setErros] = useState({});
  const [documento, setDocumento] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const tema = useTheme();
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);
  
  useEffect(() => {
    if (consignatario) {
      setNome(consignatario.nome || '');
      setDocumento(consignatario.documento || '');
      setTelefone(consignatario.telefone || '');
      setEmail(consignatario.email || '');
      setTipoDocumento(consignatario.tipoDocumento || 'cpf');
    }
  }, [consignatario]);

  useEffect(() => {
    setErros({
      nome: nome && !validarNome(nome) ? "Digite pelo menos 3 caracteres" : "",
      documento: documento && !validarDocumento(documento, tipoDocumento)
        ? 'Documento invalido' : '',
      telefone: telefone && !validarTelefone(telefone) ? "Telefone inválido" : "",
      email: email && !validarEmail(email) ? "E-mail inválido" : "",
    });
  }, [nome, documento, telefone, email, tipoDocumento]);

  const isSmallScreen = useMediaQuery('(max-width:600px)');

  const handleTipoPessoa = (event, newTipo) => {
    if (newTipo !== null) setTipoDocumento(newTipo);
  };

  const resetForm = () => {
    setNome('');
    setDocumento('');
    setTelefone('');
    setEmail('');
    setTipoDocumento('cpf');
    setErroGeral('');
  };

  const handleSalvar = async () => {
    setErroGeral(""); 

    if (!validarNome(nome) || !validarDocumento(documento, tipoDocumento)) {
      setErroGeral("Preencha os campos obrigatórios corretamente."); 
      return; 
    }

    const updateConsignatario = {
      nome: nome,
      email: email,
      telefone: removerMascara(telefone),
      tipoDocumento: tipoDocumento,
      documento: removerMascara(documento),
    };

    try {
    const atualizado = await editarConsignatario(consignatario.id, updateConsignatario); 
      if (onSave) onSave(atualizado); 
    } catch (erro) {
      console.log(erro)
      setErroGeral("Erro editar consignatario. Tente novamente.");
      setAbrirModalErro(true);
      return;
   }

    resetForm();
    onClose(); 
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: isSmallScreen ? '90vw' : '600px', height: '1024px', display: 'flex', flexDirection: 'column',}}>
        
        <Box sx={{ padding: 3, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }} >

            <Typography sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', 
            color: tema.palette.corTextoPrimario }}>EDITAR CONSIGNATÁRIO</Typography>

            <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '24px' : '32px', 
            color: tema.palette.corTextoPrimario }}>Dados principais</Typography>
            
            <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}> 

            <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', 
              color: tema.palette.corTextoSegundario }}>Nome completo </Typography>

            <InputVariante value={nome} onChange={(e) => setNome(e.target.value)} size="small"
            error={!!erros.nome} helperText={erros.nome}/>

          </Box>  

          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>  
            <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', 
              color: tema.palette.corTextoSegundario }}>Pessoa física ou jurídica?</Typography>

            <Box>
              <ToggleButtonGroup value={tipoDocumento} exclusive onChange={handleTipoPessoa}>
                <ToggleButton
                  value="cpf"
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
                  value="cnpj"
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
          </Box>

          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>  
            <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', 
              color: tema.palette.corTextoSegundario }}>CPF/CNPJ </Typography>

            <InputVariante value={documento} size="small"
            onChange={(e) => {
              const valor = tipoDocumento === "cpf"
                ? aplicarMascaraCPF(e.target.value)
                : aplicarMascaraCNPJ(e.target.value);
              setDocumento(valor);
            }}
            error={!!erros.documento} helperText={erros.documento}/>
          </Box>

          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>          
            <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', 
              color: tema.palette.corTextoSegundario }}>Telefone</Typography>

            <InputVariante value={telefone} 
            onChange={(e) => setTelefone(aplicarMascaraTelefone(e.target.value))} size="small"
            error={!!erros.telefone} helperText={erros.telefone}/>
          </Box>

          <Box sx={{display: "flex", flexDirection: "column", gap: 0.2}}>          
            <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '20px' : '24px', 
              color: tema.palette.corTextoSegundario }}>E-mail</Typography>

            <InputVariante value={email} onChange={(e) => setEmail(e.target.value)} size="small"
            error={!!erros.email} helperText={erros.email}/>
          </Box>
        </Box>

        {erroGeral && (
          <Typography sx={{color: "erro", textAlign: "center", fontWeight: "bold", marginBottom: 1,}}>
            {erroGeral}
          </Typography>
        )}

        <Box sx={{ display: 'flex', gap: 2, padding: 3}}>
          <BotaoVariante variacaoBotao={'botaoSalvar'} onClick={() => {handleSalvar()}}
            size="large">Salvar</BotaoVariante>

          <BotaoVariante variacaoBotao={'botaoCancelar'} onClick={() => { resetForm(); onClose(); }}
            size="large">Cancelar</BotaoVariante>
        </Box>
        
      </Box>

      <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)} 
      titulo="ERRO" mensagem={erroGeral}></ModalErro>

    </Drawer>
  );
}

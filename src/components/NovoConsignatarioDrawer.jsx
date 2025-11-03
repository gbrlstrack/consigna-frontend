import { useState } from "react";
import { Drawer, Typography, Box, useMediaQuery, useTheme } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import { InputVariante } from "./InputVariante";
import { validarDocumento, validarEmail, validarNome, validarTelefone } from "../utils/validacoes";
import { aplicarMascaraCNPJ, aplicarMascaraTelefone, aplicarMascaraCPF, removerMascara } from "../utils/mascaras";
import { ModalErro } from "./ModalErro";
import LabelComInputVariante from "./LabelComInputVariante";
import ToggleSeletor from "./ToogleSeletor";
import { Help } from './Help';

export default function NovoConsignatarioDrawer({ open, onClose, onSave }) {

  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);
  const [form, setForm] = useState({
    nome: '',
    tipoDocumento: 'cnpj',
    documento: '',
    telefone: '',
    email: '',
  });

  const tema = useTheme();
  const isSmallScreen = useMediaQuery('(max-width:600px)');

  const handleChange = (campo, valor) => {
    setForm(prev => {
      const novo = { ...prev, [campo]: valor };

      setErros({
        nome: campo === 'nome' ? (!validarNome(valor) ? "Digite pelo menos 3 caracteres" : "") : erros.nome,
        documento: campo === 'documento' ? (!validarDocumento(valor, novo.tipoDocumento) ? "Documento inválido" : "") : erros.documento,
        telefone: campo === 'telefone' ? (!validarTelefone(valor) ? "Telefone inválido" : "") : erros.telefone,
        email: campo === 'email' ? (!validarEmail(valor) ? "E-mail inválido" : "") : erros.email,
      });

      return novo;
    });
  };


  const resetForm = () => {
    setForm({
      nome: '',
      tipoDocumento: 'cnpj',
      documento: '',
      telefone: '',
      email: '',
    });
    setErros({});
    setErroGeral('');
  };

  const handleSalvar = async () => {
    if (!validarNome(form.nome) || !validarDocumento(form.documento, form.tipoDocumento)) {
      setErroGeral("Preencha os campos obrigatórios corretamente.");
      setAbrirModalErro(true);
      return;
    }

    const novoConsignatario = {
      nome: form.nome,
      email: form.email,
      telefone: removerMascara(form.telefone),
      tipoDocumento: form.tipoDocumento,
      documento: removerMascara(form.documento)
    };

    try {
      await onSave(novoConsignatario); 
      resetForm();
      onClose();
    } catch (erro) {
      console.log(erro);
      setErroGeral("Erro ao cadastrar consignatário. Tente novamente.");
      setAbrirModalErro(true);
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: isSmallScreen ? '90vw' : '600px', height: '100vh', display: 'flex', flexDirection: 'column' }}>
        
        <Box sx={{ padding: 3, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
          
          <Typography sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: tema.palette.corTextoPrimario }}>
            NOVO CONSIGNATÁRIO
          </Typography>

          <Typography sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', 
          color: tema.palette.corTextoPrimario }}>NOVO CONSIGNATÁRIO</Typography>

          <Typography sx={{ display: "flex", alignItems: "center", gap: 1, fontWeight: "400", fontSize: isSmallScreen ? "24px" : "32px",
          color: tema.palette.corTextoPrimario }}>Dados principais
          <Help text="Preencha as informações do consignatário nos campos a seguir."
                PopperProps={{ disablePortal: true }}
          />
          </Typography>

          <Box sx={{display: 'flex', flexDirection: 'column', gap: 1}}>
            <Typography>* Campos obrigatórios</Typography>

            <LabelComInputVariante label='Nome Completo' obrigatorio={true}>
              <InputVariante value={form.nome} onChange={(e) => handleChange('nome', e.target.value)} size="small"
              error={!!erros.nome} helperText={erros.nome}/>
            </LabelComInputVariante>
          </Box>

          <LabelComInputVariante label='Pessoa física ou jurídica?' obrigatorio>
            <ToggleSeletor
              value={form.tipoDocumento}
              onChange={(e, val) => val && handleChange("tipoDocumento", val)}
              options={[
                { value: 'cpf', label: 'Física' },
                { value: 'cnpj', label: 'Jurídica' }
              ]}
            />
          </LabelComInputVariante>

          <LabelComInputVariante label='CPF/CNPJ' obrigatorio>
            <InputVariante value={form.documento} size="small"
              onChange={(e) => handleChange("documento",
                form.tipoDocumento === "cpf" ? aplicarMascaraCPF(e.target.value) : aplicarMascaraCNPJ(e.target.value)
              )}
              error={!!erros.documento} helperText={erros.documento} />
          </LabelComInputVariante>

          <LabelComInputVariante label='Telefone'>
            <InputVariante value={form.telefone} onChange={(e) => handleChange('telefone', aplicarMascaraTelefone(e.target.value))}
              size="small" error={!!erros.telefone} helperText={erros.telefone} />
          </LabelComInputVariante>

          <LabelComInputVariante label='E-mail'>
            <InputVariante value={form.email} onChange={(e) => handleChange('email', e.target.value)} size="small"
              error={!!erros.email} helperText={erros.email} />
          </LabelComInputVariante>

        </Box>

        <Box sx={{ display: 'flex', gap: 2, padding: 3 }}>
          <BotaoVariante variacaoBotao='botaoSalvar' onClick={handleSalvar}>Salvar</BotaoVariante>
          <BotaoVariante variacaoBotao='botaoCancelar' onClick={() => { resetForm(); onClose(); }}>Cancelar</BotaoVariante>
        </Box>
      </Box>

      <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)}
        titulo="ERRO" mensagem={erroGeral} />
    </Drawer>
  );
}

import { useState, useEffect} from "react";
import { Drawer, Typography, Box, useMediaQuery, useTheme } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import { InputVariante } from "./InputVariante";
import { validarDocumento, validarEmail, validarNome, validarTelefone } from "../utils/validacoes";
import { aplicarMascaraCNPJ, aplicarMascaraTelefone, aplicarMascaraCPF, removerMascara } from "../utils/mascaras";
import { editarConsignatario } from "../services/consignatario";
import { ModalErro } from "./ModalErro";
import LabelComInputVariante from "./LabelComInputVariante";
import ToggleSeletor from "./ToogleSeletor";

export default function EditarConsignatarioDrawer({ open, onClose, onSave, consignatario }) {
  const [form, setForm] = useState({
    nome: '',
    tipoDocumento: 'cpf',
    documento: '',
    telefone: '',
    email: ''
  });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);

  const tema = useTheme();
  const isSmallScreen = useMediaQuery('(max-width:600px)');

  
  useEffect(() => {
    if (consignatario) {
      setForm({
        nome: consignatario.nome || '',
        tipoDocumento: consignatario.tipoDocumento || 'cpf',
        documento: consignatario.documento || '',
        telefone: consignatario.telefone || '',
        email: consignatario.email || ''
      });
    }
  }, [consignatario]);

  const handleChange = (campo, valor) => {
    setForm(prev => {
      const novoForm = { ...prev, [campo]: valor };

      setErros({
        ...erros,
        nome: campo === 'nome' ? (valor && !validarNome(valor) ? "Digite pelo menos 3 caracteres" : "") : erros.nome,
        documento: campo === 'documento' ? (valor && !validarDocumento(valor, novoForm.tipoDocumento) ? "Documento inválido" : erros.documento) : erros.documento,
        telefone: campo === 'telefone' ? (valor && !validarTelefone(valor) ? "Telefone inválido" : erros.telefone) : erros.telefone,
        email: campo === 'email' ? (valor && !validarEmail(valor) ? "E-mail inválido" : erros.email) : erros.email,
      });

      return novoForm;
    });
  };

  const handleTipoPessoa = (event, newTipo) => {
    if (newTipo !== null) {
      setForm(prev => ({ ...prev, tipoDocumento: newTipo, documento: '' }));
    }
  };

  const resetForm = () => {
    setForm({
      nome: '',
      tipoDocumento: 'cpf',
      documento: '',
      telefone: '',
      email: ''
    });
    setErros({});
    setErroGeral('');
  };

  const handleSalvar = async () => {
    setErroGeral('');

    if (!validarNome(form.nome) || !validarDocumento(form.documento, form.tipoDocumento)) {
      setErroGeral("Preencha os campos obrigatórios corretamente.");
      setAbrirModalErro(true);
      return;
    }

    const updateConsignatario = {
      nome: form.nome,
      email: form.email,
      telefone: removerMascara(form.telefone),
      tipoDocumento: form.tipoDocumento,
      documento: removerMascara(form.documento)
    };

    try {
      const atualizado = await editarConsignatario(consignatario.id, updateConsignatario);
      if (onSave) onSave(atualizado);
      resetForm();
      onClose();
    } catch (erro) {
      console.log(erro);
      setErroGeral("Erro ao editar consignatário. Tente novamente.");
      setAbrirModalErro(true);
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: isSmallScreen ? '90vw' : '600px', height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ padding: 3, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Typography sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: tema.palette.corTextoPrimario }}>
            EDITAR CONSIGNATÁRIO
          </Typography>

          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}>
            Dados principais
          </Typography>

          <Box sx={{display: 'flex', flexDirection: 'column', gap: 1}}>
            <Typography>* Campos obrigatórios</Typography>

            <LabelComInputVariante label='Nome Completo' obrigatorio={true}>
              <InputVariante
                value={form.nome}
                onChange={(e) => handleChange('nome', e.target.value)}
                size="small"
                error={!!erros.nome}
                helperText={erros.nome}
              />
            </LabelComInputVariante>
          </Box>

          <LabelComInputVariante label='Pessoa física ou jurídica?' obrigatorio={true}>
            <ToggleSeletor
              value={form.tipoDocumento}
              onChange={handleTipoPessoa}
              options={[
                { value: 'cpf', label: 'Física' },
                { value: 'cnpj', label: 'Jurídica' }
              ]}
            />
          </LabelComInputVariante>

          <LabelComInputVariante label='CPF/CNPJ' obrigatorio={true}>
            <InputVariante
              value={form.documento}
              size="small"
              onChange={(e) => {
                const valor = form.tipoDocumento === "cpf"
                  ? aplicarMascaraCPF(e.target.value)
                  : aplicarMascaraCNPJ(e.target.value);
                handleChange('documento', valor);
              }}
              error={!!erros.documento}
              helperText={erros.documento}
            />
          </LabelComInputVariante>

          <LabelComInputVariante label='Telefone'>
            <InputVariante
              value={form.telefone}
              size="small"
              onChange={(e) => handleChange('telefone', aplicarMascaraTelefone(e.target.value))}
              error={!!erros.telefone}
              helperText={erros.telefone}
            />
          </LabelComInputVariante>

          <LabelComInputVariante label='E-mail'>
            <InputVariante
              value={form.email}
              size="small"
              onChange={(e) => handleChange('email', e.target.value)}
              error={!!erros.email}
              helperText={erros.email}
            />
          </LabelComInputVariante>

        </Box>

        <Box sx={{ display: 'flex', gap: 2, padding: 3 }}>
          <BotaoVariante
            variacaoBotao='botaoSalvar'
            onClick={handleSalvar}
            size="large"
          >
            Salvar
          </BotaoVariante>

          <BotaoVariante
            variacaoBotao='botaoCancelar'
            onClick={() => { resetForm(); onClose(); }}
            size="large"
          >
            Cancelar
          </BotaoVariante>
        </Box>

      </Box>

      <ModalErro
        open={abrirModalErro}
        onClose={() => setAbrirModalErro(false)}
        titulo="ERRO"
        mensagem={erroGeral}
      />
    </Drawer>
  );
}

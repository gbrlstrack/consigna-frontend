import { useState } from "react";
import { Drawer, Typography, Box, useMediaQuery, useTheme } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import { InputVariante } from "./InputVariante";
import { 
  validarDescricao, validarQuantidade, validarCodigoDeBarras, validarValor, validarMargem,
  calcularValorVenda, calcularMargemLucro, moedaParaNumero,
} from "../utils/validacoes";
import LabelComInputVariante from "./LabelComInputVariante";
import { ModalErro } from "./ModalErro";
import { SeletorCategoria } from "./SeletorCategoria";
import { Help } from './Help';

export default function CadastroPecasDrawer({ open, onClose, onSave }) {
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);

  const tema = useTheme();
  const isSmallScreen = useMediaQuery('(max-width:600px)');

  const [form, setForm] = useState({
    descricao: '',
    categoria: [],
    quantidade: '',
    palavras_chave: '',
    codigo_de_barras: '',
    valorDeRepasse: '',
    margem_lucro: '',
    valorDeVenda: '',
    valorMinimo: ''
  });

  const somenteNumeros = (valor) => valor.replace(/\D/g, "");

  const handleChange = (campo, valor) => {
    setForm(prev => {
      const novoForm = { ...prev, [campo]: valor };

      setErros(prevErros => ({
        ...prevErros,
        descricao: campo === 'descricao' ? (!valor ? "Descrição é obrigatória" : !validarDescricao(valor) ? "Descrição deve ter ao menos 3 caracteres" : "") : prevErros.descricao,
        quantidade: campo === 'quantidade' ? (!valor ? "Quantidade obrigatória" : !validarQuantidade(valor) ? "Quantidade deve ser maior que 0" : "") : prevErros.quantidade,
        codigo_de_barras: campo === 'codigo_de_barras' ? (valor && !validarCodigoDeBarras(valor) ? "Código de barras inválido" : "") : prevErros.codigo_de_barras,
        valorDeRepasse: campo === 'valorDeRepasse' ? (!valor ? "Valor de repasse é obrigatório" : !validarValor(valor) ? "Valor de repasse inválido" : "") : prevErros.valorDeRepasse,
        valorDeVenda: campo === 'valorDeVenda' ? (!valor ? "Valor de venda é obrigatório" : !validarValor(valor) ? "Valor de venda inválido" : "") : prevErros.valorDeVenda,
        margem_lucro: campo === 'margem_lucro' ? (valor && !validarMargem(valor) ? "Margem inválida" : "") : prevErros.margem_lucro
      }));

      return novoForm;
    });
  };

  const resetForm = () => {
    setForm({
      descricao: '',
      categoria: null,
      quantidade: '',
      palavras_chave: '',
      codigo_de_barras: '',
      valorDeRepasse: '',
      margem_lucro: '',
      valorDeVenda: '',
      valorMinimo: ''
    });
    setErros({});
  };

  const atualizarValorVenda = (repasse, margem) => {
    if (repasse === "" || margem === "") return;
    const venda = calcularValorVenda(repasse, margem);
    handleChange('valorDeVenda', venda ? Number(venda) : '');
  };

  const atualizarMargem = (venda, repasse) => {
    if (venda === "" || repasse === "") return;
    const margem = calcularMargemLucro(repasse, venda);
    handleChange('margem_lucro', margem ? Number(margem) : '');
  };


  const handleMoedaChange = (campo, e) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (valor === "") {
      handleChange(campo, "");
      return;
    }

    const numero = Number(valor) / 100;
    handleChange(campo, numero);

    if (campo === "valorDeRepasse") {
      atualizarValorVenda(numero, form.margem_lucro || 0);
      atualizarMargem(form.valorDeVenda || 0, numero);
    }

    if (campo === "valorDeVenda") {
      atualizarMargem(numero, form.valorDeRepasse || 0);
    }
  };

  const handleSalvar = () => {
    if (
      !validarDescricao(form.descricao) ||
      !validarQuantidade(form.quantidade) ||
      !validarValor(form.valorDeRepasse) ||
      !validarValor(form.valorDeVenda)
    ) {
      setErroGeral("Preencha os campos obrigatórios corretamente.");
      setAbrirModalErro(true);
      return;
    }

    const dadosParaSalvar = {
      ...form,
      categoriaId: form.categoria?.id ?? null,
      valorDeRepasse: moedaParaNumero(form.valorDeRepasse),
      margem_lucro: form.margem_lucro === '' ? null : parseFloat(form.margem_lucro.toString().replace(',', '.')),
      valorDeVenda: moedaParaNumero(form.valorDeVenda),
      valorMinimo: form.valorMinimo === '' ? moedaParaNumero(form.valorDeRepasse) : moedaParaNumero(form.valorMinimo)
    };

    if (onSave) onSave(dadosParaSalvar);
    resetForm();
    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: isSmallScreen ? '90vw' : '600px', height: '1024px', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ padding: 3, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>

          <Typography sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: tema.palette.corTextoPrimario }}>
            CADASTRO DE PEÇAS</Typography>
          <Typography sx={{ display: "flex", alignItems: "center", gap: 1, fontWeight: "400", fontSize: isSmallScreen ? "24px" : "32px",
                    color: tema.palette.corTextoPrimario }}>Informações Gerais
                    <Help text="Principais informações da peça a ser cadastrada no lote."
                          PopperProps={{ disablePortal: true }}
                    />
          </Typography>

          <Box sx={{display: 'flex', flexDirection: 'column', gap: 1}}>
            <Typography>* Campos obrigatórios</Typography>

            <LabelComInputVariante label="Descrição" obrigatorio>
              <InputVariante value={form.descricao} onChange={e => handleChange('descricao', e.target.value)} size="small"
                error={!!erros.descricao} helperText={erros.descricao} />
            </LabelComInputVariante>
          </Box>

          <LabelComInputVariante label="Categoria">
            <SeletorCategoria value={form.categoria} onChange={(cat) => handleChange('categoria', cat)} multi={false}/>
          </LabelComInputVariante>

          <Box sx={{ display: "flex", gap: 2 }}>
            <LabelComInputVariante label="Quantidade" obrigatorio>
              <InputVariante value={form.quantidade} onChange={e => handleChange('quantidade', somenteNumeros(e.target.value))}
                size="small" error={!!erros.quantidade} helperText={erros.quantidade} />
            </LabelComInputVariante>

            <LabelComInputVariante label="Código de Barras">
              <InputVariante value={form.codigo_de_barras} onChange={e => handleChange('codigo_de_barras', somenteNumeros(e.target.value))}
                size="small" error={!!erros.codigo_de_barras} helperText={erros.codigo_de_barras} />
            </LabelComInputVariante>
          </Box>

          <Typography sx={{ display: "flex", alignItems: "center", gap: 1, fontWeight: "400", fontSize: isSmallScreen ? "24px" : "32px",
                    color: tema.palette.corTextoPrimario }}> Informações de valor
                    <Help text="Informações de valores relacionados à peça."
                          PopperProps={{ disablePortal: true }}
                    />
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>

            <LabelComInputVariante label="Valor de Repasse" obrigatorio>
              <InputVariante value={form.valorDeRepasse !== "" ? form.valorDeRepasse.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : ""}
                onChange={e => { handleMoedaChange("valorDeRepasse", e); atualizarValorVenda(form.valorDeRepasse, form.margem_lucro); }}
                size="small" error={!!erros.valorDeRepasse} helperText={erros.valorDeRepasse} />
            </LabelComInputVariante>

            <LabelComInputVariante label="Margem de Lucro (%)">
              <InputVariante value={form.margem_lucro} onChange={e => {
                const novo = e.target.value.replace(/[^0-9,]/g, '');
                handleChange('margem_lucro', novo);
                atualizarValorVenda(form.valorDeRepasse, novo);
              }} size="small" error={!!erros.margem_lucro} helperText={erros.margem_lucro} />
            </LabelComInputVariante>

          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>

            <LabelComInputVariante label="Valor de Venda" obrigatorio>
              <InputVariante
                value={form.valorDeVenda !== "" ? form.valorDeVenda.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : ""}
                onChange={e => {
                  let valor = e.target.value.replace(/\D/g, "");
                  if (valor === "") {
                    handleChange("valorDeVenda", "");
                    atualizarMargem("", form.valorDeRepasse);
                    return;
                  }
                  const numero = Number(valor) / 100;
                  handleChange("valorDeVenda", numero);
                  atualizarMargem(numero, form.valorDeRepasse);
                }}
                size="small" error={!!erros.valorDeVenda} helperText={erros.valorDeVenda}
              />
            </LabelComInputVariante>

            <LabelComInputVariante label="Valor Mínimo">
              <InputVariante value={form.valorMinimo !== "" ? form.valorMinimo.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : ""}
                onChange={e => handleMoedaChange("valorMinimo", e)} size="small" />
            </LabelComInputVariante>

          </Box>

        </Box>

        <Box sx={{ display: 'flex', gap: 2, padding: 3}}>
          <BotaoVariante variacaoBotao={'botaoSalvar'} onClick={handleSalvar} size='large'>Salvar</BotaoVariante>
          <BotaoVariante variacaoBotao={'botaoCancelar'} onClick={() => { resetForm(); onClose(); }} size='large'>Cancelar</BotaoVariante>
        </Box>

      </Box>

      <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)} titulo="ERRO" mensagem={erroGeral} />
    </Drawer>
  );
}

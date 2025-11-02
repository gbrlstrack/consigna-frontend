import { useState, useEffect } from "react";
import { Drawer, Typography, Box, useMediaQuery, useTheme } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import { InputVariante } from "./InputVariante";
import {
  validarDescricao,
  validarQuantidade,
  validarCodigoDeBarras,
  validarValor,
  validarMargem,
  calcularValorVenda,
  calcularMargemLucro,
  moedaParaNumero,
} from "../utils/validacoes";
import LabelComInputVariante from "./LabelComInputVariante";
import { ModalErro } from "./ModalErro";
import { SeletorCategoria } from "./SeletorCategoria";
import { editarPeca } from "../services/pecas";

export default function EditarPecasDrawer({ open, onClose, onSave, peca }) {
  const tema = useTheme();
  const isSmallScreen = useMediaQuery('(max-width:600px)');

  const [form, setForm] = useState({
    descricao: '',
    categoria: [],
    quantidade: '',
    palavras_chave: '',
    codigo_de_barras: '',
    valorDeRepasse: null,
    margem_lucro: null,
    valorDeVenda: null,
    valorMinimo: null
  });

  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);

  useEffect(() => {
    if (peca && open) {
      setForm({
        descricao: peca.descricao || '',
        categoria: peca.categoria || [],
        quantidade: peca.quantidade || '',
        palavras_chave: peca.palavras_chave || '',
        codigo_de_barras: peca.codigo_de_barras || '',
        valorDeRepasse: peca.valorDeRepasse != null ? Number(peca.valorDeRepasse) : null,
        margem_lucro: peca.margem_lucro != null ? Number(peca.margem_lucro) : null,
        valorDeVenda: peca.valorDeVenda != null ? Number(peca.valorDeVenda) : null,
        valorMinimo: peca.valorMinimo != null ? Number(peca.valorMinimo) : null
      });
      setErros({});
      setErroGeral('');
    }
  }, [peca, open]);

  const somenteNumeros = (valor) => valor.replace(/\D/g, "");

  const handleChange = (campo, valor) => {
    setForm(prev => {
      const novoForm = { ...prev, [campo]: valor };

      setErros(prevErros => ({
        ...prevErros,
        descricao: campo === 'descricao'
          ? (!valor ? "Descrição é obrigatória" : !validarDescricao(valor) ? "Descrição deve ter ao menos 3 caracteres" : "")
          : prevErros.descricao,
        quantidade: campo === 'quantidade'
          ? (!valor ? "Quantidade obrigatória" : !validarQuantidade(valor) ? "Quantidade deve ser maior que 0" : "")
          : prevErros.quantidade,
        codigo_de_barras: campo === 'codigo_de_barras'
          ? (valor && !validarCodigoDeBarras(valor) ? "Código de barras inválido" : "")
          : prevErros.codigo_de_barras,
        valorDeRepasse: campo === 'valorDeRepasse'
          ? (!valor ? "Valor de repasse é obrigatório" : !validarValor(valor) ? "Valor de repasse inválido" : "")
          : prevErros.valorDeRepasse,
        valorDeVenda: campo === 'valorDeVenda'
          ? (!valor ? "Valor de venda é obrigatório" : !validarValor(valor) ? "Valor de venda inválido" : "")
          : prevErros.valorDeVenda,
        margem_lucro: campo === 'margem_lucro'
          ? (valor !== null && !validarMargem(valor) ? "Margem inválida" : "")
          : prevErros.margem_lucro
      }));

      return novoForm;
    });
  };

  const resetForm = () => {
    setForm({
      descricao: '',
      categoria: [],
      quantidade: '',
      palavras_chave: '',
      codigo_de_barras: '',
      valorDeRepasse: null,
      margem_lucro: null,
      valorDeVenda: null,
      valorMinimo: null
    });
    setErros({});
    setErroGeral('');
  };

  const atualizarValorVenda = (repasse, margem) => {
    if (repasse === null || margem === null) return;
    const venda = calcularValorVenda(repasse, margem);
    if (venda !== '') handleChange('valorDeVenda', Number(venda));
  };

  const atualizarMargem = (venda, repasse) => {
    if (venda === null || repasse === null) return;
    const margem = calcularMargemLucro(repasse, venda);
    if (margem !== '') handleChange('margem_lucro', Number(margem));
  };

  const handleMoedaChange = (campo, e) => {
    let valor = e.target.value.replace(/\D/g, "");
    const numero = valor === "" ? null : Number(valor) / 100;
    handleChange(campo, numero);

    if (campo === 'valorDeRepasse') {
      atualizarValorVenda(numero ?? 0, form.margem_lucro ?? 0);
      atualizarMargem(form.valorDeVenda ?? 0, numero ?? 0);
    }

    if (campo === 'valorDeVenda') {
      atualizarMargem(numero ?? 0, form.valorDeRepasse ?? 0);
    }

    if (campo === 'valorMinimo') {
      handleChange(campo, numero);
    }
  };

  const handleSalvar = async () => {
    if (!validarDescricao(form.descricao) ||
        !validarQuantidade(form.quantidade) ||
        !validarValor(form.valorDeRepasse) ||
        !validarValor(form.valorDeVenda)) {
      setErroGeral("Preencha os campos obrigatórios corretamente.");
      setAbrirModalErro(true);
      return;
    }

    const dadosAtualizados = {
      ...peca,
      ...form,
      valorDeRepasse: moedaParaNumero(form.valorDeRepasse),
      valorDeVenda: moedaParaNumero(form.valorDeVenda),
      margem_lucro: form.margem_lucro === null ? null : parseFloat(form.margem_lucro),
      valorMinimo: form.valorMinimo === null ? moedaParaNumero(form.valorDeRepasse) : moedaParaNumero(form.valorMinimo)
    };

    try {
      const resp = await editarPeca(peca.id, dadosAtualizados);
      if (onSave) onSave(resp.data);
      resetForm();
      onClose();
    } catch (erro) {
      console.error("Erro ao editar peça", erro.response?.data || erro.message);
      setErroGeral("Erro ao editar peça. Tente novamente.");
      setAbrirModalErro(true);
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={() => { resetForm(); onClose(); }}>
      <Box sx={{ width: isSmallScreen ? '90vw' : '600px', height: '1024px', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ padding: 3, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Typography sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: tema.palette.corTextoPrimario }}>
            EDITAR PEÇA
          </Typography>

          <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}>
            Informações Gerais
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography>* Campos obrigatórios</Typography>
            <LabelComInputVariante label="Descrição" obrigatorio>
              <InputVariante
                value={form.descricao}
                onChange={e => handleChange('descricao', e.target.value)}
                size="small"
                error={!!erros.descricao}
                helperText={erros.descricao}
              />
            </LabelComInputVariante>
          </Box>

          <LabelComInputVariante label="Categoria">
            <SeletorCategoria value={form.categoria} onChange={(lista) => handleChange('categoria', lista)} />
          </LabelComInputVariante>

          <Box sx={{ display: "flex", gap: 2 }}>
            <LabelComInputVariante label="Quantidade" obrigatorio>
              <InputVariante
                value={form.quantidade}
                onChange={e => handleChange('quantidade', somenteNumeros(e.target.value))}
                size="small"
                error={!!erros.quantidade}
                helperText={erros.quantidade}
              />
            </LabelComInputVariante>

            <LabelComInputVariante label="Código de Barras">
              <InputVariante
                value={form.codigo_de_barras}
                onChange={e => handleChange('codigo_de_barras', somenteNumeros(e.target.value))}
                size="small"
                error={!!erros.codigo_de_barras}
                helperText={erros.codigo_de_barras}
              />
            </LabelComInputVariante>
          </Box>

          <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}>
            Informações de valor
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <LabelComInputVariante label="Valor de Repasse" obrigatorio>
              <InputVariante
                value={form.valorDeRepasse !== null ? form.valorDeRepasse.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : ""}
                onChange={e => handleMoedaChange("valorDeRepasse", e)}
                size="small"
                error={!!erros.valorDeRepasse}
                helperText={erros.valorDeRepasse}
              />
            </LabelComInputVariante>

            <LabelComInputVariante label="Margem de Lucro (%)">
              <InputVariante
                value={form.margem_lucro ?? ''}
                onChange={e => {
                  let novo = e.target.value.replace(/[^0-9,]/g, '');
                  if (novo.includes(',')) novo = novo.replace(',', '.');
                  const novoFloat = novo === '' ? null : parseFloat(novo);
                  handleChange('margem_lucro', novoFloat);
                  atualizarValorVenda(form.valorDeRepasse ?? 0, novoFloat ?? 0);
                }}
                size="small"
                error={!!erros.margem_lucro}
                helperText={erros.margem_lucro}
              />
            </LabelComInputVariante>
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <LabelComInputVariante label="Valor de Venda" obrigatorio>
              <InputVariante
                value={form.valorDeVenda !== null ? form.valorDeVenda.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : ""}
                onChange={e => handleMoedaChange("valorDeVenda", e)}
                size="small"
                error={!!erros.valorDeVenda}
                helperText={erros.valorDeVenda}
              />
            </LabelComInputVariante>

            <LabelComInputVariante label="Valor Mínimo">
              <InputVariante
                value={form.valorMinimo !== null ? form.valorMinimo.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : ""}
                onChange={e => handleMoedaChange("valorMinimo", e)}
                size="small"
              />
            </LabelComInputVariante>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, padding: 3 }}>
          <BotaoVariante variacaoBotao='botaoSalvar' onClick={handleSalvar} size='large'>Salvar</BotaoVariante>
          <BotaoVariante variacaoBotao='botaoCancelar' onClick={() => { resetForm(); onClose(); }} size='large'>Cancelar</BotaoVariante>
        </Box>

        <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)} titulo="ERRO" mensagem={erroGeral} />
      </Box>
    </Drawer>
  );
}

import { useState, useEffect } from "react";
import { Drawer, Typography, Box, useMediaQuery, useTheme } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import { InputVariante } from "./InputVariante";
import { 
  validarDescricao, validarQuantidade, validarCodigoDeBarras, validarValor, validarMargem,
  calcularValorVenda, calcularMargemLucro 
} from "../utils/validacoes";
import LabelComInputVariante from "./LabelComInputVariante";
import { ModalErro } from "./ModalErro";
import { editarPeca } from "../services/pecas";
import { SeletorCategoria } from "./SeletorCategoria";

export default function EditarPecasDrawer({ open, onClose, onSave, peca, localEdit = true }) {
  const tema = useTheme();
  const isSmallScreen = useMediaQuery('(max-width:600px)');

  const [form, setForm] = useState({
    descricao: '',
    categoria: '',
    quantidade: '',
    palavras_chave: '',
    codigo_de_barras: '',
    valorDeRepasse: '',
    margem_lucro: '',
    valorDeVenda: '',
    valorMinimo: ''
  });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);

  const somenteNumeros = (valor) => valor.replace(/\D/g, "");
  const somenteNumerosDecimais = (valor) => {
    let novoValor = valor.replace(/[^0-9.,]/g, '');
    const partes = novoValor.split(/[,.]/);
    if (partes.length > 2) {
      novoValor = partes[0] + ',' + partes.slice(1).join('');
    }
    return novoValor;
  };

  useEffect(() => {
    if (peca) {
      setForm({
        descricao: peca.descricao || '',
        categoria: peca.categoria || '',
        quantidade: peca.quantidade || '',
        palavras_chave: peca.palavras_chave || '',
        codigo_de_barras: peca.codigo_de_barras || '',
        valorDeRepasse: peca.valorDeRepasse?.toString().replace('.', ',') || '',
        margem_lucro: peca.margem_lucro?.toString().replace('.', ',') || '',
        valorDeVenda: peca.valorDeVenda?.toString().replace('.', ',') || '',
        valorMinimo: peca.valorMinimo?.toString().replace('.', ',') || ''
      });
    }
  }, [peca]);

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
      categoria: '',
      quantidade: '',
      palavras_chave: '',
      codigo_de_barras: '',
      valorDeRepasse: '',
      margem_lucro: '',
      valorDeVenda: '',
      valorMinimo: ''
    });
    setErros({});
    setErroGeral('');
  };

  const atualizarValorVenda = (novoRepasse, novaMargem) => {
    const repasseNormalizado = (novoRepasse ?? form.valorDeRepasse).toString().replace(',', '.');
    const margemNormalizada = (novaMargem ?? form.margem_lucro).toString().replace(',', '.');

    const venda = calcularValorVenda(repasseNormalizado, margemNormalizada);
    handleChange('valorDeVenda', venda ? venda.replace('.', ',') : '');
  };

  const atualizarMargem = (novoVenda, novoRepasse) => {
    const vendaNormalizada = (novoVenda ?? form.valorDeVenda).toString().replace(',', '.');
    const repasseNormalizado = (novoRepasse ?? form.valorDeRepasse).toString().replace(',', '.');

    const margem = calcularMargemLucro(repasseNormalizado, vendaNormalizada);
    handleChange('margem_lucro', margem ? margem.replace('.', ',') : '');
  };

  const handleSalvar = () => {
    if (!validarDescricao(form.descricao) || !validarQuantidade(form.quantidade) ||
        !validarValor(form.valorDeRepasse) || !validarValor(form.valorDeVenda)) {
      setErroGeral("Preencha os campos obrigatórios corretamente.");
      setAbrirModalErro(true);
      return;
    }

    const dadosAtualizados = { ...peca, ...form };

    if (localEdit) {
      onSave(dadosAtualizados);
      onClose();
    } else {
      editarPeca(peca.id, dadosAtualizados)
        .then(resp => {
          if (onSave) onSave(resp.data);
          onClose();
        })
        .catch(erro => {
          console.error("Erro ao editar peça", erro.response?.data || erro.message);
          setErroGeral("Erro ao editar peça. Tente novamente.");
          setAbrirModalErro(true);
        });
    }
  };


  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: isSmallScreen ? '90vw' : '600px', height: '1024px', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ padding: 3, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
          
          <Typography sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: tema.palette.corTextoPrimario }}>
            EDITAR PEÇA
          </Typography>

          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}>
            Informações Gerais
          </Typography>

          <Box sx={{display: 'flex', flexDirection: 'column', gap: 1}}>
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
            <SeletorCategoria 
              value={form.categoria} 
              onChange={e => handleChange('categoria', e.target.value)} 
            />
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
                value={form.valorDeRepasse} 
                onChange={e => { 
                  const valor = somenteNumerosDecimais(e.target.value);
                  handleChange('valorDeRepasse', valor);
                  atualizarValorVenda(valor, form.margem_lucro);
                }} 
                size="small"
                error={!!erros.valorDeRepasse} 
                helperText={erros.valorDeRepasse} 
              />
            </LabelComInputVariante>

            <LabelComInputVariante label="Margem de Lucro">
              <InputVariante 
                value={form.margem_lucro} 
                onChange={e => { 
                  const valor = somenteNumerosDecimais(e.target.value);
                  handleChange('margem_lucro', valor);
                  atualizarValorVenda(form.valorDeRepasse, valor);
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
                value={form.valorDeVenda} 
                onChange={e => { 
                  const valor = somenteNumerosDecimais(e.target.value);
                  handleChange('valorDeVenda', valor);
                  atualizarMargem(valor, form.valorDeRepasse);
                }} 
                size="small"
                error={!!erros.valorDeVenda} 
                helperText={erros.valorDeVenda} 
              />
            </LabelComInputVariante>

            <LabelComInputVariante label="Valor Mínimo">
              <InputVariante 
                value={form.valorMinimo} 
                onChange={e => handleChange('valorMinimo', somenteNumerosDecimais(e.target.value))} 
                size="small" 
              />
            </LabelComInputVariante>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, padding: 3 }}>
          <BotaoVariante variacaoBotao="botaoSalvar" onClick={handleSalvar} size="large">Salvar</BotaoVariante>
          <BotaoVariante variacaoBotao="botaoCancelar" onClick={() => { resetForm(); onClose(); }} size="large">Cancelar</BotaoVariante>
        </Box>

        <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)} titulo="ERRO" mensagem={erroGeral} />
      </Box>
    </Drawer>
  );
}

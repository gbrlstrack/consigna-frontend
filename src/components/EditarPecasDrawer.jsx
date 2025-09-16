import { useState, useEffect } from "react";
import { Drawer, Typography, Box, useMediaQuery, useTheme } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import { InputVariante } from "./InputVariante";
import { 
  validarDescricao, validarQuantidade, validarCodigoDeBarras, validarValor, validarMargem,
  calcularValorVenda, calcularMargemLucro 
} from "../utils/validacoes";
import { ModalErro } from "./ModalErro";
import { editarPeca } from "../services/pecas";

export default function EditarPecasDrawer({ open, onClose, onSave, peca }) {
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [palavras_chave, setPalavrasChave] = useState('');
  const [codigo_de_barras, setCodigoDeBarras] = useState('');
  const [valorDeRepasse, setValorDeRepasse] = useState('');
  const [margem_lucro, setMargemLucro] = useState('');
  const [valorDeVenda, setValorDeVenda] = useState('');
  const [valorMinimo, setValorMinimo] = useState('');
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);

  const tema = useTheme();
  const isSmallScreen = useMediaQuery('(max-width:600px)');

  useEffect(() => {
    if (peca) {
      setDescricao(peca.descricao || '');
      setCategoria(peca.categoria || '');
      setQuantidade(peca.quantidade || '');
      setPalavrasChave(peca.palavras_chave || '');
      setCodigoDeBarras(peca.codigo_de_barras || '');
      setValorDeRepasse(peca.valorDeRepasse || '');
      setMargemLucro(peca.margem_lucro || '');
      setValorDeVenda(peca.valorDeVenda || '');
      setValorMinimo(peca.valorMinimo || '');
    }
  }, [peca]);

  useEffect(() => {
    setErros({
      descricao: !descricao ? "Descrição é obrigatória" : descricao && !validarDescricao(descricao) ? "Descrição deve ter ao menos 3 caracteres" : "",
      quantidade: !quantidade ? "Quantidade obrigatória" : quantidade && !validarQuantidade(quantidade) ? "Quantidade deve ser maior que 0" : "",
      codigo_de_barras: codigo_de_barras && !validarCodigoDeBarras(codigo_de_barras) ? "Código de barras inválido" : "",
      valorDeRepasse: !valorDeRepasse ? "Valor de repasse é obrigatório" : valorDeRepasse && !validarValor(valorDeRepasse) ? "Valor de repasse inválido" : "",
      valorDeVenda: !valorDeVenda ? "Valor de venda é obrigatório" : valorDeVenda && !validarValor(valorDeVenda) ? "Valor de venda inválido" : "",
      margem_lucro: margem_lucro && !validarMargem(margem_lucro) ? "Margem inválida" : ""
    });
  }, [descricao, quantidade, codigo_de_barras, valorDeRepasse, valorDeVenda, margem_lucro]);

  const resetForm = () => {
    setDescricao(''); setCategoria(''); setQuantidade('');
    setPalavrasChave(''); setCodigoDeBarras('');
    setValorDeRepasse(''); setMargemLucro('');
    setValorDeVenda(''); setValorMinimo('');
    setErros({});
    setErroGeral('');
  };

  const somenteNumeros = (valor) => valor.replace(/\D/g, "");

  const atualizarValorVenda = (novoRepasse, novaMargem) => {
    const venda = calcularValorVenda(novoRepasse || valorDeRepasse, novaMargem || margem_lucro);
    setValorDeVenda(venda.toString());
  };

  const atualizarMargem = (novoVenda, novoRepasse) => {
    const margem = calcularMargemLucro(novoRepasse || valorDeRepasse, novoVenda || valorDeVenda);
    setMargemLucro(margem.toString());
  };

  const handleSalvar = async () => {

    const possuiErro = Object.values(erros).some(msg => msg !== "");
    if (possuiErro) {
      setErroGeral("Corrija os erros antes de salvar.");
      setAbrirModalErro(true);
      return;
    }

  const pecaAtualizada = {
      ...peca, 
      descricao,
      categoria,
      quantidade,
      palavras_chave,
      codigo_de_barras,
      valorDeRepasse,
      margem_lucro,
      valorDeVenda,
      valorMinimo,
    };

    try {
      const resp = await editarPeca(peca.id, pecaAtualizada);

      if (onSave) onSave(resp.data);

      resetForm();
      onClose();
    } catch (erro) {
      console.error("Erro ao editar peça", erro.response?.data || erro.message);
      setErroGeral("Erro ao editar peça. Tente novamente");
      setAbrirModalErro(true);
    }
  };



  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: isSmallScreen ? '90vw' : '600px', height: '1024px', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ padding: 3, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
          
          <Typography sx={{ fontWeight: "bold", fontSize: isSmallScreen ? '32px' : '40px', color: tema.palette.corTextoPrimario }}>EDITAR PEÇA</Typography>
          <Typography sx={{ fontWeight: "400", fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}>Informações Gerais</Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.2 }}>
            <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>Descrição</Typography>
            <InputVariante value={descricao} onChange={e => setDescricao(e.target.value)} size="small"
              error={!!erros.descricao} helperText={erros.descricao} />
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>Categoria</Typography>
              <InputVariante value={categoria} onChange={e => setCategoria(e.target.value)} size="small"/>
            </Box>
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>QTD</Typography>
              <InputVariante value={quantidade} onChange={e => setQuantidade(somenteNumeros(e.target.value))} size="small"
                error={!!erros.quantidade} helperText={erros.quantidade} />
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.2 }}>
            <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>Códigos de Barras</Typography>
            <InputVariante value={codigo_de_barras} onChange={e => setCodigoDeBarras(somenteNumeros(e.target.value))} size="small"
              error={!!erros.codigo_de_barras} helperText={erros.codigo_de_barras} />
          </Box>

          <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '24px' : '32px', color: tema.palette.corTextoPrimario }}>Informações de valor</Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>Valor repasse</Typography>
              <InputVariante value={valorDeRepasse} onChange={e => { setValorDeRepasse(somenteNumeros(e.target.value)); atualizarValorVenda(somenteNumeros(e.target.value), margem_lucro); }} size="small"
                error={!!erros.valorDeRepasse} helperText={erros.valorDeRepasse} />
            </Box>
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>Margem Lucro</Typography>
              <InputVariante value={margem_lucro} onChange={e => { setMargemLucro(somenteNumeros(e.target.value)); atualizarValorVenda(valorDeRepasse, somenteNumeros(e.target.value)); }} size="small"
                error={!!erros.margem_lucro} helperText={erros.margem_lucro} />
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>Valor de Venda</Typography>
              <InputVariante value={valorDeVenda} onChange={e => { setValorDeVenda(somenteNumeros(e.target.value)); atualizarMargem(somenteNumeros(e.target.value), valorDeRepasse); }} size="small"
                error={!!erros.valorDeVenda} helperText={erros.valorDeVenda} />
            </Box>
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography sx={{ fontWeight: 400, fontSize: isSmallScreen ? '20px' : '24px', color: tema.palette.corTextoSegundario }}>Valor mínimo</Typography>
              <InputVariante value={valorMinimo} onChange={e => setValorMinimo(somenteNumeros(e.target.value))} size="small" />
            </Box>
          </Box>

        </Box>

        <Box sx={{ display: 'flex', gap: 2, padding: 3}}>
          <BotaoVariante variacaoBotao={'botaoSalvar'} onClick={handleSalvar} size='large'>Salvar</BotaoVariante>
          <BotaoVariante variacaoBotao={'botaoCancelar'} onClick={() => { resetForm(); onClose(); }} size='large'>Cancelar</BotaoVariante>
        </Box>

        <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)}
          titulo="ERRO" mensagem={erroGeral} />

      </Box>
    </Drawer>
  );
}

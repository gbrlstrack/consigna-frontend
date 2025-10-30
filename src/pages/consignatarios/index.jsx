import { useEffect, useState, useCallback } from "react";
import { Box } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import NovoConsignatarioDrawer from "../../components/NovoConsignatarioDrawer";
import { deletarConsignatario, listarConsignatarios } from "../../services/consignatario";
import { ModalConfirmacao } from "../../components/ModalConfirmacao";
import EditarConsignatarioDrawer from '../../components/EditarConsignatarioDrawer'
import { ModalErro } from "../../components/ModalErro";

export function TelaConsignatarios() {
  const [drawerNovoOpen, setDrawerNovoOpen] = useState(false);
  const [drawerEditarOpen, setDrawerEditarOpen] = useState(false);
  //const [pesquisa, setPesquisa] = useState("");
  const [consignatarios, setConsignatarios] = useState([]);
  const [abrirModal, setAbrirModal] = useState(false);
  const [consignatarioDeletar, setConsignatarioDeletar] = useState(null);
  const [consignatarioEditar, setConsignatarioEditar] = useState(null);
  const [abrirModalErro, setAbrirModalErro] = useState(false);
  const [erroGeral, setErroGeral] = useState('');
  const [pagina, setPagina] = useState(0);
  const [tamanhoPagina, setTamanhoPagina] = useState(10);
  const [totalElementos, setTotalElementos] = useState(0);
  const [typingTimeout, setTypingTimeout] = useState(null)

  const NomeColunaConsignatarios = [
    { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
    { key: 'nome', label: 'NOME', minWidth: 250 },
    { key: 'documento', label: 'CNPJ / CPF', minWidth: 175 },
    { key: 'telefone', label: 'TELEFONE', minWidth: 170 },
    { key: 'email', label: 'E-MAIL', minWidth: 220 },
  ];

  /*const consignatariosFiltrados = consignatarios.filter(c =>
    NomeColunaConsignatarios.some(col =>
      String(c[col.key ?? ""]).toLowerCase().includes(pesquisa.toLowerCase())
    )
  );*/

  const atualizarListaConsignatarios = useCallback(async () => {
    try {
      const resp = await listarConsignatarios(pagina, tamanhoPagina, "nome,asc");
      setConsignatarios(resp.data.content);
      setTotalElementos(resp.data.totalElements);
    } catch (erro) {
      console.error("Erro ao listar consignatários:", erro);
      setErroGeral("Erro ao carregar lista de consignatários");
      setAbrirModalErro(true);
    }
  }, [pagina, tamanhoPagina]);

  useEffect(() => {
    atualizarListaConsignatarios();
  }, [atualizarListaConsignatarios])
  
  function handleDeletarConsignatario(id) {
    deletarConsignatario(id)
      .then(() => { atualizarListaConsignatarios() })
      .catch((erro) => {
        console.log(erro);
        setErroGeral('Erro ao deletar consignatario. Tente novamente')
        setAbrirModalErro(true)
      });
  };

  const handleSearch = (evt) => {
    const searchTerm = evt.target.value;

    // Se já existe um timeout em execução, cancela ele
    if (typingTimeout) clearTimeout(typingTimeout);

    // Cria um novo timeout que só vai rodar se o usuário parar de digitar
    const timeout = setTimeout(() => {
      atualizarListaConsignatarios(searchTerm);
    }, 500); // espera 500ms

    // Salva esse timeout no estado
    setTypingTimeout(timeout);
  }

  return (
    <TelaLayoutBase titulo={'CONSIGNATÁRIOS'} subtitulo={'/FORNECEDORES'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>
        <BarraPesquisa placeholder={'Pesquisar por consignatario...'} 
          onChange={handleSearch}
        />

        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />} sx={{ width: '120px' }}
          onClick={() => setDrawerNovoOpen(true)}> NOVO </BotaoVariante>
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados
        colunas={NomeColunaConsignatarios}
        linhas={consignatarios}
        total={totalElementos}
        pagina={pagina}
        setPagina={setPagina}
        tamanhoPagina={tamanhoPagina}
        setTamanhoPagina={setTamanhoPagina}
        onEditar={(linha) => {setConsignatarioEditar(linha); setDrawerEditarOpen(true)}}
        onDeletar={(linha) => {setAbrirModal(true); setConsignatarioDeletar(linha)}}
        mensagemVazia="Sem dados de consignatários"/>
      </Box>

      <NovoConsignatarioDrawer open={drawerNovoOpen} onClose={() => setDrawerNovoOpen(false)}
        onSave={() => { atualizarListaConsignatarios() }} />

      {consignatarioEditar && (
        <EditarConsignatarioDrawer open={drawerEditarOpen} consignatario={consignatarioEditar}
          onClose={() => { setDrawerEditarOpen(false); setConsignatarioEditar(null); }}
          onSave={async () => {
            await atualizarListaConsignatarios();
            setDrawerEditarOpen(false);
            setConsignatarioEditar(null);
          }}
        />
      )}

      <ModalConfirmacao open={abrirModal} onClose={() => setAbrirModal(false)}
        onConfirm={() => { handleDeletarConsignatario(consignatarioDeletar.id); setAbrirModal(false) }}
        titulo="Deletar consignatario" mensagem="Deseja deletar esse consignatario?"></ModalConfirmacao>

      <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)}
        titulo="ERRO" mensagem={erroGeral}></ModalErro>

    </TelaLayoutBase>
  );
}

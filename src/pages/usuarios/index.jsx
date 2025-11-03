import { Box } from "@mui/material";
import { useState,  } from "react";
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
//import { ModalConfirmacao } from "../../components/ModalConfirmacao";
import { ModalErro } from "../../components/ModalErro";
//import { getUsers} from "../../services/users";
import ModalNovoUsuario from "../../components/ModalNovoUsuario";
import ModalEditarUsuario from "../../components/ModalEditarUsuario";
import useUsers from "../../hooks/useUsers";

export function TelaUsuarios() {
  const [abrirModalNovo, setAbrirModalNovo] = useState(false);
  const [abrirModalEditar, setAbrirModalEditar] = useState(false);
  //const [pesquisa, setPesquisa] = useState("");
  //const [usuarios, setUsuarios] = useState([]);
  const [usuarioEditar, setUsuarioEditar] = useState(null);
  //const [abrirModalDelete, setAbrirModalDelete] = useState(false);
  //const [usuarioDeletar, setUsuarioDeletar] = useState(null);
  //const [abrirModalErro, setAbrirModalErro] = useState(false);
  //const [erroGeral, setErroGeral] = useState('');
  const { userList, page, setPage, totalElements, size, setSize, loadUsers, update, erro, setErro  } = useUsers();

  const NomeColunaUsuarios = [
    { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
    { key: 'id', label:'ID', minWidth: 30},
    { key: 'nome', label: 'NOME', minWidth: 250 },
    { key: 'login', label: 'USUÁRIO', minWidth: 175 },
    { key: 'email', label: 'E-MAIL', minWidth: 220 },
  ];

  /*
  const usuariosFiltrados = usuarios.filter(u =>
    NomeColunaUsuarios.some(col =>
      String(u[col.key ?? ""]).toLowerCase().includes(pesquisa.toLowerCase())
    )
  );*/

  /*
  async function atualizarListaUsuarios() {
    try {
      const resp = await getUsers();
      const ordenados = resp.data.content.sort((a, b) =>
        a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
      );
      setUsuarios(ordenados);
    } catch (erro) {
      console.error(erro);
      setErroGeral("Erro ao carregar lista de usuários");
      setAbrirModalErro(true);
    }
  }

  useEffect(() => {
    atualizarListaUsuarios();
  }, []); */

  return (
    <TelaLayoutBase titulo={'USUÁRIOS'} subtitulo={'/ALTERAR SENHA'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>
        {/* <BarraPesquisa placeholder={'Pesquisar por usuário...'} value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)} /> */}

        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />}
          sx={{ width: '120px' }} onClick={() => setAbrirModalNovo(true)}>
          NOVO
        </BotaoVariante>
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados
          colunas={NomeColunaUsuarios}
          linhas={userList}
          mensagemVazia="Sem usuários cadastrados"
          paginacao
          total={totalElements}
          pagina={page}
          setPagina={setPage}
          tamanhoPagina={size}
          setTamanhoPagina={setSize}
          onEditar={(linha) => {
            setUsuarioEditar(linha);
            setAbrirModalEditar(true);
          }}
          //onDeletar={(linha) => { setUsuarioDeletar(linha); setAbrirModalDelete(true) }}
        />
      </Box>

      {abrirModalNovo && (
        <ModalNovoUsuario
          open={abrirModalNovo}
          onClose={() => setAbrirModalNovo(false)}
          onSave={() => { loadUsers(); setAbrirModalNovo(false); }}
        />
      )}

      {usuarioEditar && (
        <ModalEditarUsuario
          open={abrirModalEditar}
          usuarioSelecionado={usuarioEditar}
          onClose={() => { setAbrirModalEditar(false); setUsuarioEditar(null); }}
          onSave={update}
        />
      )}  

      <ModalErro
        open={!!erro}
        onClose={() => setErro(null)}
        titulo="ERRO"
        mensagem={erro}
      />
    </TelaLayoutBase>
  );
}

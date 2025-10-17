import { useEffect, useState } from "react";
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
  const [pesquisa, setPesquisa] = useState("");
  const [consignatarios, setConsignatarios] = useState([]);
  const [abrirModal, setAbrirModal] = useState(false);
  const [consignatarioDeletar, setConsignatarioDeletar] = useState(null);
  const [consignatarioEditar, setConsignatarioEditar] = useState(null);
  const [abrirModalErro, setAbrirModalErro] = useState(false);
  const [erroGeral, setErroGeral] = useState('');

  useEffect(() => {
    listarConsignatarios()
      .then((resp) => {setConsignatarios(resp.data)})
      .catch((erro) => {
        console.log(erro); 
        setErroGeral('Erro ao listar consignatarios. Tente novamente')
        setAbrirModalErro(true)
      });
  }, [])
  
  const NomeColunaConsignatarios = [
    { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
    { key: 'nome', label: 'NOME', minWidth: 250 },
    { key: 'documento', label: 'CNPJ / CPF', minWidth: 175 },
    { key: 'telefone', label: 'TELEFONE', minWidth: 170 },
    { key: 'email', label: 'E-MAIL', minWidth: 220 },
  ];

  const consignatariosFiltrados = consignatarios.filter(c =>
    NomeColunaConsignatarios.some(col =>
    String(c[col.key ?? ""]).toLowerCase().includes(pesquisa.toLowerCase())
    )
  );

  function handleDeletarConsignatario(id) {
    deletarConsignatario(id)
    .then(() => {listarConsignatarios().then((resp) => setConsignatarios(resp.data));})
    .catch((erro) => {
      console.log(erro);
      setErroGeral('Erro ao deletar consignatario. Tente novamente')
      setAbrirModalErro(true)
    });
  };

  return (
    <TelaLayoutBase titulo={'CONSIGNATÁRIOS'} subtitulo={'/FORNECEDORES'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>
        <BarraPesquisa placeholder={'Pesquisar por consignatario...'} value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}/>
        
        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />} sx={{ width:'120px' }} 
        onClick={() => setDrawerNovoOpen(true)}> NOVO </BotaoVariante>

      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados colunas={NomeColunaConsignatarios} linhas={consignatariosFiltrados} 
        onEditar={(linha) => {setConsignatarioEditar(linha); setDrawerEditarOpen(true)}} 
        onDeletar={(linha) => {setAbrirModal(true); setConsignatarioDeletar(linha)}} mensagemVazia={'Sem dados de consignatários'}/>
      </Box>

      <NovoConsignatarioDrawer open={drawerNovoOpen} onClose={() => setDrawerNovoOpen(false) } 
      onSave={() => {
        listarConsignatarios()
          .then(resp => setConsignatarios([...resp.data]))
          .catch(err => console.log("Erro ao atualizar lista:", err));
      }}/>

      {consignatarioEditar && (
          <EditarConsignatarioDrawer open={drawerEditarOpen} consignatario={consignatarioEditar}
          onClose={() => {setDrawerEditarOpen(false); setConsignatarioEditar(null);} }
          onSave={(editarConsignatario) => {setConsignatarios(prev => prev.map(c => c.id === consignatarioEditar.id ? 
            { ...c, ...editarConsignatario } : c)); setDrawerEditarOpen(false); setConsignatarioEditar(null);}}/>
      )}
      
      <ModalConfirmacao open={abrirModal} onClose={() => setAbrirModal(false)} 
      onConfirm={()=> {handleDeletarConsignatario(consignatarioDeletar.id); setAbrirModal(false)}}
      titulo="Deletar consignatario" mensagem="Deseja deletar esse consignatario?"></ModalConfirmacao>

      <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)} 
      titulo="ERRO" mensagem={erroGeral}></ModalErro>

    </TelaLayoutBase>
  );
}

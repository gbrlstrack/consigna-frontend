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

export function TelaConsignatarios() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pesquisa, setPesquisa] = useState("");
  const [consignatarios, setConsignatarios] = useState([]);
  const [abrirModal, setAbrirModal] = useState(false);
  const [consignatarioDeletar, setConsignatarioDeletar] = useState(null);

  useEffect(() => {
    listarConsignatarios()
      .then((resp) => {setConsignatarios(resp.data)})
      .catch((erro) => console.log(erro));
  }, [])
  
  const NomeColunaConsignatarios = [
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

  const testeEditar = () => {
  };

  function handleDeletarConsignatario(id) {
    deletarConsignatario(id)
    .then(() => {listarConsignatarios().then((resp) => setConsignatarios(resp.data));})
    .catch((erro) => {console.log(erro);});
  };

  return (
    <TelaLayoutBase titulo={'CONSIGNATÁRIOS'} subtitulo={'/FORNECEDORES'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>
        <BarraPesquisa placeholder={'Pesquisar por consignatario...'} value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}/>
        
        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />} sx={{ width:'120px' }} 
        onClick={() => setDrawerOpen(true)}> NOVO </BotaoVariante>

        <NovoConsignatarioDrawer open={drawerOpen} onClose={() => setDrawerOpen(false) } 
        onSave={(novoConsignatario) => {setConsignatarios(prev => [novoConsignatario, ...prev]); }}/>
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados colunas={NomeColunaConsignatarios} linhas={consignatariosFiltrados} onEditar={testeEditar} 
        onDeletar={(linha) => {setAbrirModal(true); setConsignatarioDeletar(linha)}} mensagemVazia={'Sem dados de consignatários'}/>
      </Box>

      <ModalConfirmacao open={abrirModal} onClose={() => setAbrirModal(false)} 
      onConfirm={()=> {handleDeletarConsignatario(consignatarioDeletar.id); setAbrirModal(false)}}
      titulo="Deletar consignatario" mensagem="Deseja deletar esse consignatario?"></ModalConfirmacao>

    </TelaLayoutBase>
  );
}

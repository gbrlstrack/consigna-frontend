import { useState } from "react";
import { Box } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import NovoConsignatarioDrawer from "../../components/NovoConsignatarioDrawer";

export function TelaConsignatarios() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [consignatarios, setConsignatarios] = useState([]);

  const testeNomeColuna = [
    { key: 'nome', label: 'NOME', minWidth: 250 },
    { key: 'documento', label: 'CNPJ / CPF', minWidth: 175 },
    { key: 'telefone', label: 'TELEFONE', minWidth: 170 },
    { key: 'email', label: 'E-MAIL', minWidth: 220 },
  ];

  const adicionarConsignatario = (novo) => {
    const id = consignatarios.length > 0 ? consignatarios[consignatarios.length - 1].id + 1 : 1;

    const consignatarioParaTabela = {
      id,
      nome: novo.nome,
      documento: novo.cpf_cnpj,
      telefone: novo.telefone,
      email: novo.email,
    };

    setConsignatarios(prev => [...prev, consignatarioParaTabela]);
  };

  const testeEditar = (supplier) => {
    console.log('Editando:', supplier);
    alert(`Editar fornecedor: ${supplier.name}`);
  };

  const testeDeletar = (supplier) => {
    console.log('Deletando:', supplier);
    alert(`Deletar fornecedor: ${supplier.name}`);
  };

  return (
    <TelaLayoutBase titulo={'CONSIGNATÁRIOS'} subtitulo={'/FORNECEDORES'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>
        <BarraPesquisa placeholder={'Pesquisar por consignatario...'} />
        
        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />} sx={{ width:'120px' }} 
        onClick={() => setDrawerOpen(true)}> NOVO </BotaoVariante>

        <NovoConsignatarioDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onSave={adicionarConsignatario}/>
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados colunas={testeNomeColuna} linhas={consignatarios} onEditar={testeEditar} 
        onDeletar={testeDeletar} mensagemVazia={'Sem dados de consignatários'}/>
      </Box>

    </TelaLayoutBase>
  );
}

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
  const [pesquisa, setPesquisa] = useState("");

  const consignatarios = [
    { id: 1, nome: 'TESTE DA SILVA LTDA', documento: 'XX.XXX.XXX/0001-XX', telefone: '(99) 99999-9999', email: 'contato@testedasilva.com.br',},
    { id: 2, nome: 'FORNECEDOR EXEMPLO S.A.', documento: 'YY.YYY.YYY/0001-YY', telefone: '(88) 88888-8888', email: 'compras@exemplo.com'},
  ]
  
  const testeNomeColuna = [
    { key: 'nome', label: 'NOME', minWidth: 250 },
    { key: 'documento', label: 'CNPJ / CPF', minWidth: 175 },
    { key: 'telefone', label: 'TELEFONE', minWidth: 170 },
    { key: 'email', label: 'E-MAIL', minWidth: 220 },
  ];

  const consignatariosFiltrados = consignatarios.filter(c =>
    testeNomeColuna.some(col =>
    String(c[col.key]).toLowerCase().includes(pesquisa.toLowerCase())
    )
  );

  const testeEditar = () => {
  };

  const testeDeletar = () => {
  };

  return (
    <TelaLayoutBase titulo={'CONSIGNATÁRIOS'} subtitulo={'/FORNECEDORES'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>
        <BarraPesquisa placeholder={'Pesquisar por consignatario...'} value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}/>
        
        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />} sx={{ width:'120px' }} 
        onClick={() => setDrawerOpen(true)}> NOVO </BotaoVariante>

        <NovoConsignatarioDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}/>
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados colunas={testeNomeColuna} linhas={consignatariosFiltrados} onEditar={testeEditar} 
        onDeletar={testeDeletar} mensagemVazia={'Sem dados de consignatários'}/>
      </Box>

    </TelaLayoutBase>
  );
}

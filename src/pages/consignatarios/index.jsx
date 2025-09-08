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

  // --- Estado real dos consignatários ---
  const [consignatarios, setConsignatarios] = useState([ { id: 1, name: 'TESTE DA SILVA LTDA', cnpj: 'XX.XXX.XXX/0001-XX', phone: '(99) 99999-9999', email: 'contato@testedasilva.com.br', city: 'São Paulo', teste: 'teste'}, { id: 2, name: 'FORNECEDOR EXEMPLO S.A.', cnpj: 'YY.YYY.YYY/0001-YY', phone: '(88) 88888-8888', email: 'compras@exemplo.com', city: 'Rio de Janeiro', teste:'teste'}, { id: 2, name: 'FORNECEDOR EXEMPLO S.A.', cnpj: 'YY.YYY.YYY/0001-YY', phone: '(88) 88888-8888', email: 'compras@exemplo.com', city: 'Rio de Janeiro', teste:'teste'}, { id: 2, name: 'FORNECEDOR EXEMPLO S.A.', cnpj: 'YY.YYY.YYY/0001-YY', phone: '(88) 88888-8888', email: 'compras@exemplo.com', city: 'Rio de Janeiro', teste:'teste'}, { id: 2, name: 'FORNECEDOR EXEMPLO S.A.', cnpj: 'YY.YYY.YYY/0001-YY', phone: '(88) 88888-8888', email: 'compras@exemplo.com', city: 'Rio de Janeiro', teste:'teste'}, { id: 2, name: 'FORNECEDOR EXEMPLO S.A.', cnpj: 'YY.YYY.YYY/0001-YY', phone: '(88) 88888-8888', email: 'compras@exemplo.com', city: 'Rio de Janeiro', teste:'teste'}, { id: 2, name: 'FORNECEDOR EXEMPLO S.A. COM NOME MUITO GRANDE', cnpj: 'YY.YYY.YYY/0001-YY', phone: '(88) 88888-8888', email: 'compras@exemplo.com', city: 'Rio de Janeiro', teste:'teste'}, ]);

  const testeNomeColuna = [
    { key: 'name', label: 'NOME', minWidth: 250 },
    { key: 'cnpj', label: 'CNPJ / CPF', minWidth: 175 },
    { key: 'phone', label: 'TELEFONE', minWidth: 170 },
    { key: 'email', label: 'E-MAIL', minWidth: 220 },
    { key: 'city', label: 'CIDADE', minWidth: 150 },
    { key: 'teste', label: 'TESTE', minWidth: 150 },
  ];

  // --- Função para adicionar consignatário ---
  const adicionarConsignatario = (novo) => {
    const id = consignatarios.length > 0 ? consignatarios[consignatarios.length - 1].id + 1 : 1;

    const consignatarioParaTabela = {
      id,
      name: novo.nome,
      cnpj: novo.cpf_cnpj,
      phone: novo.telefone,
      email: novo.email,
      city: ''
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
        
        {/* Botão que abre o Drawer */}
        <BotaoVariante
          variacaoBotao='botaoPadrao'
          startIcon={<AddCircleOutlineIcon />}
          sx={{ width:'120px' }}
          onClick={() => setDrawerOpen(true)}
        >
          NOVO
        </BotaoVariante>

        {/* Drawer */}
        <NovoConsignatarioDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          onSave={adicionarConsignatario}
        />
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados
          colunas={testeNomeColuna}
          linhas={consignatarios}
          onEditar={testeEditar}
          onDeletar={testeDeletar}
        />
      </Box>
    </TelaLayoutBase>
  );
}

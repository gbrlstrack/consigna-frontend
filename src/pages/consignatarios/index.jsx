import { useState } from "react";
import { Box } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import NovoConsignatarioDrawer from "../../components/NovoConsignatarioDrawer";
import { ModalConfirmacao } from "../../components/ModalConfirmacao";
import EditarConsignatarioDrawer from '../../components/EditarConsignatarioDrawer';
import { ModalErro } from "../../components/ModalErro";
import useConsignatarios from "../../hooks/useConsignatario";

export function TelaConsignatarios() {

  const [drawerNovoOpen, setDrawerNovoOpen] = useState(false);
  const [drawerEditarOpen, setDrawerEditarOpen] = useState(false);
  const [abrirModal, setAbrirModal] = useState(false);
  const [consignatarioDeletar, setConsignatarioDeletar] = useState(null);
  const [consignatarioEditar, setConsignatarioEditar] = useState(null);
  const [typingTimeout, setTypingTimeout] = useState(null);

  const {
    consignatarios,
    pagina,
    tamanhoPagina,
    totalElementos,
    setPagina,
    setTamanhoPagina,
    search,
    save,
    update,
    destroy,
    erro,
    setErro,
    isLoading
  } = useConsignatarios();

  const NomeColunaConsignatarios = [
    { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
    { key: 'nome', label: 'NOME', minWidth: 250 },
    { key: 'documento', label: 'CNPJ / CPF', minWidth: 175 },
    { key: 'telefone', label: 'TELEFONE', minWidth: 170 },
    { key: 'email', label: 'E-MAIL', minWidth: 220 },
  ];

  const handleSearch = (evt) => {
    const value = evt.target.value;

    if (typingTimeout) clearTimeout(typingTimeout);

    const timeout = setTimeout(() => {
      search(value);
    }, 500);

    setTypingTimeout(timeout);
  };

  return (
    <TelaLayoutBase titulo={'CONSIGNATÁRIOS'} subtitulo={'/FORNECEDORES'}>
      
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>
        <BarraPesquisa placeholder={'Pesquisar por consignatário...'} onChange={handleSearch} />

        <BotaoVariante
          variacaoBotao='botaoPadrao'
          startIcon={<AddCircleOutlineIcon />}
          sx={{ width: '120px' }}
          onClick={() => setDrawerNovoOpen(true)}
        >
          NOVO
        </BotaoVariante>
      </Box>

      <Box marginTop={'15px'}>
        <TabelaDados
          colunas={NomeColunaConsignatarios}
          linhas={consignatarios}
          total={totalElementos}
          paginacao={true}
          pagina={pagina}
          setPagina={setPagina}
          tamanhoPagina={tamanhoPagina}
          setTamanhoPagina={setTamanhoPagina}
          carregando={isLoading}
          onEditar={(linha) => { setConsignatarioEditar(linha); setDrawerEditarOpen(true); }}
          onDeletar={(linha) => { setAbrirModal(true); setConsignatarioDeletar(linha); }}
          mensagemVazia="Sem dados de consignatários"
        />
      </Box>

      <NovoConsignatarioDrawer
        open={drawerNovoOpen}
        onClose={() => setDrawerNovoOpen(false)}
        onSave={save}
      />

      {consignatarioEditar && (
        <EditarConsignatarioDrawer
          open={drawerEditarOpen}
          consignatario={consignatarioEditar}
          onClose={() => { setDrawerEditarOpen(false); setConsignatarioEditar(null); }}
          onSave={(dados) => update(consignatarioEditar.id, dados)}
        />
      )}

      <ModalConfirmacao
        open={abrirModal}
        onClose={() => setAbrirModal(false)}
        onConfirm={() => { destroy(consignatarioDeletar.id); setAbrirModal(false); }}
        titulo="Deletar consignatário"
        mensagem="Deseja realmente deletar esse consignatário?"
      />

      <ModalErro open={!!erro} onClose={() => {setErro(null)}} titulo="ERRO" mensagem={erro} />

    </TelaLayoutBase>
  );
}

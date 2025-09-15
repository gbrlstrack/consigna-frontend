import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { SeletorFornecedor } from '../../components/SeletorFornecedor';
import { useState, useEffect } from "react";
import { InputVariante } from '../../components/InputVariante';
import { ModalConfirmacao } from '../../components/ModalConfirmacao';
import CadastroPecasDrawer from "../../components/CadastroPecasDrawer";
import { listarConsignatarios } from "../../services/consignatario";
import { saveLote } from '../../services/lote';
import useLote from '../../hooks/useLote';
import useUsers from '../../hooks/useUsers';

export function TelaNovoLote() {

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [consignatarios, setConsignatarios] = useState([]);
    const [consignatarioSelecionado, setConsignatarioSelecionado] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [pecasCadastradas, setPecasCadastradas] = useState([]);
    const { save } = useLote()
    const { userList } = useUsers()

    useEffect(() => {
        listarConsignatarios()
            .then((resp) => { setConsignatarios(resp.data) })
            .catch((erro) => console.log(erro));
    }, [])

    const quantidadePecas = pecasCadastradas.reduce(
        (total, peca) => total + (peca.quantidade ?? 1), 0
    );

    const NomeColunasNovoLote = [
        { key: 'descricao', label: 'DESCRICAO', minWidth: 200 },
        { key: 'valor', label: 'VALOR', minWidth: 60 },
        { key: 'quantidade', label: 'QTD', minWidth: 60 },
        { key: 'codigo', label: 'CODIGO', minWidth: 120 },
        { key: 'repasse', label: 'VALOR REPASSE', minWidth: 60 },
    ];

    const testeEditar = () => {
    };

    const testeDeletar = () => {
    };

    const limparPecas = () => {
        setPecasCadastradas([]);
        setConsignatarioSelecionado(null);
        setOpenConfirm(false);
    };

    const handleSavePeca = (novaPeca) => {
        setPecasCadastradas(prev => [...prev, novaPeca])
    }

    const handleSaveLote = () => {
        const loteData = {
            pecas: pecasCadastradas,
            consignatarioId: consignatarioSelecionado.id,
            //TODO: Automatizar com o usuario logado
            usuarioId: userList[0].id
        }
        save(loteData)
    }

    return (
        <TelaLayoutBase titulo={'NOVO LOTE'} subtitulo={'/cadastro de peças'}>

            <Box display={'flex'} flexDirection={'column'} gap={'2vh'} marginBlockStart={'-3vh'}>
                <Typography variant='h6'>DADOS DO LOTES</Typography>

                <Box display={'flex'} flexDirection={'column'} gap={'1vh'}>
                    <Typography variant='h7'>Consignatário</Typography>
                    <SeletorFornecedor fornecedores={consignatarios} value={consignatarioSelecionado} onChange={setConsignatarioSelecionado}>
                    </SeletorFornecedor>
                </Box>

                <Box display={'flex'} flexDirection={'row'} gap={'3vh'}>
                    <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />}
                        sx={{ width: '170px', height: '40px', marginTop: 'auto' }}
                        onClick={() => setDrawerOpen(true)}
                    >ADICIONAR PEÇAS</BotaoVariante>

                    {/* Drawer */}
                    <CadastroPecasDrawer
                        open={drawerOpen}
                        onClose={() => setDrawerOpen(false)}
                        onSave={handleSavePeca}
                    />

                    <Box>
                        <Typography>Data criação</Typography>
                        <InputVariante disabled size='small' sx={{ width: '170px' }}></InputVariante>
                    </Box>

                    <Box>
                        <Typography>Número do Lote</Typography>
                        <InputVariante disabled size='small' sx={{ width: '170px' }}></InputVariante>
                    </Box>
                </Box>

                <Typography variant='h6' marginTop={'10px'}>PEÇAS DO LOTES</Typography>

                <Box>
                    <TabelaDados colunas={NomeColunasNovoLote} linhas={pecasCadastradas}
                        onEditar={testeEditar} onDeletar={testeDeletar} mensagemVazia={'Sem peças cadastradas'}></TabelaDados>
                </Box>

                <Box display={'flex'} flexDirection={'row'} marginBlockEnd={'20px'} justifyContent="space-between">
                    <Typography variant='h6' marginBlockStart={'auto'}>Quantidade de peças: {quantidadePecas}</Typography>

                    <Box display={'flex'} flexDirection={'row'} gap={'3vh'} mr={'40px'}>
                        <BotaoVariante variacaoBotao='botaoCancelar' sx={{ width: '100px' }}
                            onClick={() => setOpenConfirm(true)}>LIMPAR</BotaoVariante>

                        <BotaoVariante onClick={handleSaveLote} variacaoBotao='botaoSalvar' sx={{ width: '100px' }}>SALVAR</BotaoVariante>
                    </Box>
                </Box>

            </Box>

            <ModalConfirmacao open={openConfirm} onClose={() => setOpenConfirm(false)} onConfirm={limparPecas}
                titulo="Confirmar Limpeza" mensagem="Limpar peças já cadastradas?">
            </ModalConfirmacao>

        </TelaLayoutBase>
    )
}

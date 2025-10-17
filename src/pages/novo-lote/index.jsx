import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import CadastroPecasDrawer from "../../components/CadastroPecasDrawer";
import { useState, useEffect } from "react";
import { SeletorFornecedor } from '../../components/SeletorFornecedor';
import { ModalConfirmacao } from '../../components/ModalConfirmacao';
import { listarConsignatarios } from "../../services/consignatario";
import useLote from '../../hooks/useLote';
import useUsers from '../../hooks/useUsers';
import EditarPecasDrawer from '../../components/EditarPecasDrawer';
import { ModalErro } from '../../components/ModalErro';

export function TelaNovoLote() {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [consignatarios, setConsignatarios] = useState([]);
    const [consignatarioSelecionado, setConsignatarioSelecionado] = useState(null);
    const [openConfirmLimpar, setOpenConfirmLimpar] = useState(false);
    const [openConfirmRemover, setOpenConfirmRemover] = useState(false);
    const [pecaSelecionada, setPecaSelecionada] = useState(null);
    const [pecasCadastradas, setPecasCadastradas] = useState([]);
    const { save } = useLote();
    const { userList } = useUsers();
    const [abrirModalErro, setAbrirModalErro] = useState(false);
    const [erroGeral, setErroGeral] = useState('');
    const [pecaEditar, setPecaEditar] = useState(null)
    const [drawerEditarOpen, setDrawerEditarOpen] = useState(false)

    useEffect(() => {
        listarConsignatarios()
            .then(resp => setConsignatarios(resp.data))
            .catch(erro => console.log(erro));
    }, []);

    const quantidadePecas = pecasCadastradas.reduce(
        (total, peca) => total + (peca.quantidade ?? 1), 0
    );

    const NomeColunasNovoLote = [
        { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
        { key: 'descricao', label: 'DESCRICAO', minWidth: 200 },
        { key: 'valor', label: 'VALOR', minWidth: 60 },
        { key: 'quantidade', label: 'QTD', minWidth: 60 },
        { key: 'codigo', label: 'CODIGO', minWidth: 120 },
        { key: 'repasse', label: 'VALOR REPASSE', minWidth: 60 },
    ];

    const handleSavePeca = (novaPeca) => setPecasCadastradas(prev => [...prev, novaPeca]);

    const handleSaveLote = () => {

        if (!consignatarioSelecionado){
            setErroGeral('Selecione um consignatario');
            setAbrirModalErro(true);
            return;
        }
            
        if (pecasCadastradas.length === 0){
            setErroGeral('Lote sem peças');
            setAbrirModalErro(true);
            return;
        }  

        const loteData = {
            pecas: pecasCadastradas,
            consignatarioId: consignatarioSelecionado.id,
            usuarioId: userList[0].id
        };
        
        save(loteData);
    };

    const limparPecas = () => {
        setPecasCadastradas([]);
        setConsignatarioSelecionado(null);
        setOpenConfirmLimpar(false);
    };

    const removerPeca = () => {
        setPecasCadastradas(prev => prev.filter(p => p.id !== pecaSelecionada.id));
        setOpenConfirmRemover(false);
        setPecaSelecionada(null);
    };

    return (
        <TelaLayoutBase titulo={'NOVO LOTE'} subtitulo={'/cadastro de peças'}>
            <Box display={'flex'} flexDirection={'column'} gap={'2vh'} marginBlockStart={'-3vh'}>
                <Typography variant='h6'>DADOS DO LOTE</Typography>

                <Box display={'flex'} flexDirection={'column'} gap={'1vh'}>
                    <Typography variant='h7'>Consignatário</Typography>
                    <SeletorFornecedor fornecedores={consignatarios} value={consignatarioSelecionado} onChange={setConsignatarioSelecionado} />
                </Box>

                <Box display={'flex'} flexDirection={'row'} gap={'3vh'}>
                    <BotaoVariante
                        variacaoBotao='botaoPadrao'
                        startIcon={<AddCircleOutlineIcon />}
                        sx={{ width: '170px', height: '40px', marginTop: 'auto' }}
                        onClick={() => setDrawerOpen(true)}
                    >ADICIONAR PEÇAS</BotaoVariante>

                    <CadastroPecasDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onSave={handleSavePeca} />

                </Box>

                <Typography variant='h6' marginTop={'10px'}>PEÇAS DO LOTE</Typography>

                <Box>
                    <TabelaDados
                        colunas={NomeColunasNovoLote}
                        linhas={pecasCadastradas}
                        onEditar={(peca) => {setPecaEditar(peca); setDrawerEditarOpen(true);}}
                        onDeletar={(peca) => { setPecaSelecionada(peca); setOpenConfirmRemover(true); }}
                        mensagemVazia={'Sem peças cadastradas'}
                    />
                </Box>

                <Box display={'flex'} flexDirection={'row'} marginBlockEnd={'20px'} justifyContent="space-between">
                    <Typography variant='h6' marginBlockStart={'auto'}>Quantidade de peças: {quantidadePecas}</Typography>

                    <Box display={'flex'} flexDirection={'row'} gap={'3vh'} mr={'40px'}>
                        <BotaoVariante variacaoBotao='botaoCancelar' sx={{ width: '100px' }} onClick={() => setOpenConfirmLimpar(true)}>LIMPAR</BotaoVariante>

                        <BotaoVariante onClick={handleSaveLote} variacaoBotao='botaoSalvar' sx={{ width: '100px' }}>SALVAR</BotaoVariante>
                    </Box>
                </Box>
            </Box>

            {pecaEditar && (
                <EditarPecasDrawer open={drawerEditarOpen} onClose={() => setDrawerEditarOpen(false)} peca={pecaEditar}
                onSave={(pecaAtualizada) => {
                    setPecasCadastradas(prev => prev.map(p => p.id === pecaAtualizada.id ? pecaAtualizada : p));
                }}/>
            )}

            <ModalConfirmacao
                open={openConfirmLimpar}
                onClose={() => setOpenConfirmLimpar(false)}
                onConfirm={limparPecas}
                titulo="Confirmar Limpeza"
                mensagem="Deseja limpar todas as peças cadastradas?"
            />

            <ModalConfirmacao
                open={openConfirmRemover}
                onClose={() => setOpenConfirmRemover(false)}
                onConfirm={removerPeca}
                titulo="Remover Peça"
                mensagem={`Deseja remover a peça "${pecaSelecionada?.descricao}"?`}
            />

            <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)} 
            titulo="ERRO" mensagem={erroGeral}></ModalErro>

        </TelaLayoutBase>
    );
}

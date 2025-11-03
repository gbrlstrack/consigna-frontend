import { Box, Input, Typography } from '@mui/material';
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
import LabelComInputVariante from '../../components/LabelComInputVariante';
import { InputVariante } from '../../components/InputVariante';
import { v4 } from 'uuid';
import { LabelInputHelp } from '../../components/LabelInputHelp';
import { gerarRlatorioUltimoLote } from '../../services/relatorios';

export function TelaNovoLote() {

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [consignatarios, setConsignatarios] = useState([]);
    const [consignatarioSelecionado, setConsignatarioSelecionado] = useState(null);
    const [openConfirmLimpar, setOpenConfirmLimpar] = useState(false);
    const [openConfirmRemover, setOpenConfirmRemover] = useState(false);
    const [pecaSelecionada, setPecaSelecionada] = useState(null);
    const [pecasCadastradas, setPecasCadastradas] = useState([]);
    const [abrirModalErro, setAbrirModalErro] = useState(false);
    const [erroGeral, setErroGeral] = useState('');
    const [pecaEditar, setPecaEditar] = useState(null)
    const [drawerEditarOpen, setDrawerEditarOpen] = useState(false)

    const { save } = useLote();
    const { currentUser } = useUsers();

    const NomeColunasNovoLote = [
        { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
        { key: 'descricao', label: 'DESCRICAO', minWidth: 200 },
        { key: 'valorDeVenda', label: 'VALOR', minWidth: 60 },
        { key: 'quantidade', label: 'QTD', minWidth: 60 },
        { key: 'codigo', label: 'CODIGO', minWidth: 120 },
        { key: 'valorDeRepasse', label: 'VALOR REPASSE', minWidth: 60 },
    ];

    async function consignatariosAlfabetico() {
        try {
        const resp = await listarConsignatarios();
        const ordenados = resp.data.content.sort((a, b) =>
            a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
        );
        setConsignatarios(ordenados);
        } catch (erro) {
        console.error("Erro ao listar consignatários:", erro);
        setErroGeral("Erro ao carregar lista de consignatários");
        setAbrirModalErro(true);
        }
    }

    useEffect(() => {
        consignatariosAlfabetico();
    }, []);

    const quantidadePecas = pecasCadastradas.reduce(
        (total, peca) => total + (parseInt(peca.quantidade) ?? 1), 0
    );

    const handleSavePeca = (novaPeca) => {
        const novaComId = { ...novaPeca, localId: v4() };
        setPecasCadastradas(prev => [...prev, novaComId]);
    };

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
            usuarioId: currentUser
        };
        
        save(loteData);
        gerarRlatorioUltimoLote()
    };

    const limparPecas = () => {
        setPecasCadastradas([]);
        setConsignatarioSelecionado(null);
        setOpenConfirmLimpar(false);
    };

    const removerPeca = () => {
        setPecasCadastradas(prev => prev.filter(p => p.localId !== pecaSelecionada.localId));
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

                    <Box display='flex' flexDirection='column'>
                        <Typography variant='body1'>Data de Entrada</Typography>
                        <InputVariante disabled value={new Date().toLocaleDateString('pt-BR')} 
                        size='small' sx={{width:'150px'}}/>
                    </Box>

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

                        <LabelInputHelp helpText={"Salvar e gerar recibo"}>
                            <BotaoVariante onClick={handleSaveLote} variacaoBotao='botaoSalvar' sx={{ width: '150px' }}>
                            SALVAR E GERAR</BotaoVariante>
                        </LabelInputHelp>
                    </Box>
                </Box>

            </Box>

            {pecaEditar && (
                <EditarPecasDrawer open={drawerEditarOpen} onClose={() => setDrawerEditarOpen(false)} peca={pecaEditar}
                localEdit={true}
                onSave={(pecaAtualizada) => {
                    setPecasCadastradas(prev =>
                        prev.map(p => p.localId === pecaAtualizada.localId ? pecaAtualizada : p)
                    );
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

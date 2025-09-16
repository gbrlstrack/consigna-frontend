import { Box, Typography } from '@mui/material';
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { SeletorFornecedor } from '../../components/SeletorFornecedor';
import CadastroPecasDrawer from "../../components/CadastroPecasDrawer";
import EditarPecasDrawer from '../../components/EditarPecasDrawer';
import { ModalConfirmacao } from '../../components/ModalConfirmacao';
import { ModalErro } from '../../components/ModalErro';
import { listarConsignatarios } from "../../services/consignatario";
import { getLoteById, updateLote } from "../../services/lote";
import useUsers from '../../hooks/useUsers';

export function TelaEditarLote() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { userList } = useUsers();

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [drawerEditarOpen, setDrawerEditarOpen] = useState(false);
    const [pecasCadastradas, setPecasCadastradas] = useState([]);
    const [pecaEditar, setPecaEditar] = useState(null);
    const [pecaSelecionada, setPecaSelecionada] = useState(null);
    const [consignatarios, setConsignatarios] = useState([]);
    const [consignatarioSelecionado, setConsignatarioSelecionado] = useState(null);

    const [openConfirmRemover, setOpenConfirmRemover] = useState(false);
    const [abrirModalErro, setAbrirModalErro] = useState(false);
    const [erroGeral, setErroGeral] = useState('');
    const [statusLote, setStatusLote] = useState('');

    useEffect(() => {
        listarConsignatarios().then(resp => setConsignatarios(resp.data));

        getLoteById(id)
            .then(resp => {
                const lote = resp.data;
                setStatusLote(lote.status);

                if (lote.status !== "ATIVO") {
                    setErroGeral('Este lote não pode ser editado pois não está ativo.');
                    setAbrirModalErro(true);
                }

                setConsignatarioSelecionado(lote.consignatario);
                setPecasCadastradas(lote.pecas);
            })
            .catch(erro => {
                console.log(erro)
                setErroGeral('Erro ao carregar lote');
                setAbrirModalErro(true);
            });
    }, [id]);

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

    const handleUpdateLote = () => {
        if (statusLote !== "ATIVO") return;

        const loteData = {
            pecas: pecasCadastradas,
            consignatarioId: consignatarioSelecionado?.id,
            usuarioId: userList[0].id
        };

        updateLote(id, loteData)
            .then(() => navigate('/lotes'))
            .catch(() => {
                setErroGeral('Erro ao atualizar lote');
                setAbrirModalErro(true);
            });
    };

    const removerPeca = () => {
        setPecasCadastradas(prev => prev.filter(p => p.id !== pecaSelecionada.id));
        setOpenConfirmRemover(false);
        setPecaSelecionada(null);
    };

    return (
        <TelaLayoutBase titulo={'EDITAR LOTE'} subtitulo={'/edição de peças'}>
            <Box display={'flex'} flexDirection={'column'} gap={'2vh'} marginBlockStart={'-3vh'}>
                <Typography variant='h6'>DADOS DO LOTE</Typography>

                <Box display={'flex'} flexDirection={'column'} gap={'1vh'}>
                    <Typography variant='h7'>Consignatário</Typography>
                    <SeletorFornecedor
                        fornecedores={consignatarios}
                        value={consignatarioSelecionado}
                        onChange={setConsignatarioSelecionado}
                        disabled={statusLote !== "ATIVO"}
                    />
                </Box>

                <Box display={'flex'} flexDirection={'row'} gap={'3vh'}>
                    <BotaoVariante
                        variacaoBotao='botaoPadrao'
                        startIcon={<AddCircleOutlineIcon />}
                        sx={{ width: '170px', height: '40px', marginTop: 'auto' }}
                        onClick={() => setDrawerOpen(true)}
                        disabled={statusLote !== "ATIVO"}
                    >
                        ADICIONAR PEÇAS
                    </BotaoVariante>

                    <CadastroPecasDrawer
                        open={drawerOpen}
                        onClose={() => setDrawerOpen(false)}
                        onSave={(novaPeca) => setPecasCadastradas(prev => [...prev, novaPeca])}
                    />
                </Box>

                <Typography variant='h6' marginTop={'10px'}>PEÇAS DO LOTE</Typography>

                <Box>
                    <TabelaDados
                        colunas={NomeColunasNovoLote}
                        linhas={pecasCadastradas}
                        onEditar={(peca) => { setPecaEditar(peca); setDrawerEditarOpen(true); }}
                        onDeletar={(peca) => { setPecaSelecionada(peca); setOpenConfirmRemover(true); }}
                        mensagemVazia={'Sem peças cadastradas'}
                    />
                </Box>

                <Box display={'flex'} flexDirection={'row'} marginBlockEnd={'20px'} justifyContent="space-between">
                    <Typography variant='h6' marginBlockStart={'auto'}>
                        Quantidade de peças: {quantidadePecas}
                    </Typography>

                    <Box display={'flex'} flexDirection={'row'} gap={'3vh'} mr={'40px'}>
                        <BotaoVariante
                            onClick={handleUpdateLote}
                            variacaoBotao='botaoSalvar'
                            size='large'
                            disabled={statusLote !== "ATIVO"}
                        >
                            SALVAR ALTERAÇÕES
                        </BotaoVariante>
                    </Box>
                </Box>
            </Box>

            {pecaEditar && (
                <EditarPecasDrawer
                    open={drawerEditarOpen}
                    onClose={() => setDrawerEditarOpen(false)}
                    peca={pecaEditar}
                    onSave={(pecaAtualizada) => {
                        setPecasCadastradas(prev => prev.map(p => p.id === pecaAtualizada.id ? pecaAtualizada : p));
                        setDrawerEditarOpen(false);
                        setPecaEditar(null);
                    }}
                />
            )}

            <ModalConfirmacao
                open={openConfirmRemover}
                onClose={() => setOpenConfirmRemover(false)}
                onConfirm={removerPeca}
                titulo="Remover Peça"
                mensagem={`Deseja remover a peça "${pecaSelecionada?.descricao}"?`}
            />

            <ModalErro
                open={abrirModalErro}
                onClose={() => {
                    setAbrirModalErro(false);
                }}
                titulo="ERRO"
                mensagem={erroGeral}
            />
        </TelaLayoutBase>
    );
}

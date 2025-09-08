

import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { SeletorFornecedor } from '../../components/SeletorFornecedor';
import { useState, useEffect } from "react";
import { InputVariante } from '../../components/InputVariante';

export function TelaNovoLote() {  

    const [fornecedores, setFornecedores] = useState([]);
    const [fornecedorSelecionado, setFornecedorSelecionado] = useState(null);
    let quantidadePeças = 5;

    useEffect(() => {
        setFornecedores([
        { id: 1, nome: "Fornecedor A" },
        { id: 2, nome: "Fornecedor B" },
        { id: 3, nome: "Fornecedor C" },
        ]);
    }, []);

    const NomeColunasNovoLote = [
        { key: 'descricao', label: 'DESCRICAO', minWidth: 200 },
        { key: 'valor', label: 'VALOR', minWidth: 60 },
        { key: 'quantidade', label: 'QTD', minWidth: 60 },
        { key: 'codigo', label: 'CODIGO', minWidth: 120 },
        { key: 'repasse', label: 'VALOR REPASSE', minWidth: 60 },
    ];


    const testeEditar = (supplier) => {
        console.log('Editando:', supplier);
        alert(`Editar fornecedor: ${supplier.name}`);
    };

    const testeDeletar = (supplier) => {
        console.log('Deletando:', supplier);
        alert(`Deletar fornecedor: ${supplier.name}`);
    };

    const testeConsignatarios = [
    ];

    return (
        <TelaLayoutBase titulo={'NOVO LOTE'} subtitulo={'/cadastro de peças'}>

            <Box display={'flex'} flexDirection={'column'} gap={'2vh'} marginBlockStart={'-3vh'}> 
                <Typography variant='h6'>DADOS DO LOTES</Typography>

                <Box display={'flex'} flexDirection={'column'} gap={'1vh'}>
                    <Typography variant='h7'>Consignatário</Typography>
                    <SeletorFornecedor fornecedores={fornecedores} value={fornecedorSelecionado} onChange={setFornecedorSelecionado}>
                    </SeletorFornecedor>
                </Box>

                <Box display={'flex'} flexDirection={'row'} gap={'3vh'}>
                    <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon/>}
                    sx={{width:'170px', height:'40px', marginTop:'auto'}}>ADICIONAR PEÇAS</BotaoVariante>

                    <Box>
                        <Typography>Data criação</Typography>
                        <InputVariante disabled size='small' sx={{width: '170px'}}></InputVariante>
                    </Box>

                    <Box>
                        <Typography>Número do Lote</Typography>
                        <InputVariante disabled size='small' sx={{width: '170px'}}></InputVariante>
                    </Box>
                </Box>

                <Typography variant='h6' marginTop={'10px'}>PEÇAS DO LOTES</Typography>

                <Box>
                    <TabelaDados colunas={NomeColunasNovoLote} linhas={testeConsignatarios}
                    onEditar={testeEditar} onDeletar={testeDeletar}></TabelaDados>
                </Box>

                <Box display={'flex'} flexDirection={'row'} marginBlockEnd={'20px'} justifyContent="space-between">
                    <Typography variant='h7' marginBlockStart={'auto'}>Quantidade de peças: {quantidadePeças}</Typography>

                    <Box display={'flex'} flexDirection={'row'} gap={'3vh'} mr={'40px'}>
                        <BotaoVariante variacaoBotao='botaoCancelar' sx={{width: '100px'}}>LIMPAR</BotaoVariante>
                        <BotaoVariante variacaoBotao='botaoSalvar' sx={{width: '100px'}}>SALVAR</BotaoVariante>     
                    </Box>
                </Box>

            </Box>

        </TelaLayoutBase>
    )
}


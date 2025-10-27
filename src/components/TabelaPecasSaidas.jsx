import React from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  IconButton, TextField, useTheme
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export function TabelaPecasSaidas({ colunas, linhas, onAlterarQtd, onAlterarValor, onDeletar, mensagemVazia }) {
  const tema = useTheme();

  const normalizarQuantidade = (linha, valorStr) => {
    if (valorStr === "") return { valor: 0, valorStr: "" };
    let qtd = parseInt(valorStr);
    if (isNaN(qtd)) qtd = 1;
    if (linha.quantidadeDisponivel != null && qtd > linha.quantidadeDisponivel) qtd = linha.quantidadeDisponivel;
    if (qtd < 1) qtd = 1;
    return { valor: qtd, valorStr: qtd.toString() };
  };

  const normalizarValor = (linha, valorStr) => {
    if (valorStr === "") return { valor: 0, valorStr: "" };
    let valor = parseFloat(valorStr);
    if (isNaN(valor)) valor = 0;
    if (linha.valorMinimo != null && valor < linha.valorMinimo) valor = linha.valorMinimo;
    return { valor, valorStr: valor.toString() };
  };

  return (
    <Paper sx={{ width: '98%', overflow: 'hidden', backgroundColor: tema.palette.corSegundaria }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow
              sx={{
                '& .MuiTableCell-head': {
                  backgroundColor: tema.palette.corPrimaria,
                  color: tema.palette.corLateral,
                  fontWeight: 'bold',
                  padding: '8px',
                },
              }}
            >

              {colunas.map((coluna) => (
                <TableCell key={coluna.key} style={{ minWidth: coluna.minWidth, color:tema.palette.corTextoLateral}}
                sx={{textAlign: coluna.key == 'acoes' ? 'center' : 'left'}}>
                  {coluna.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {linhas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={colunas.length + 1} align="center"
                  sx={{ padding: '20px', fontStyle: 'italic', color: tema.palette.corTextoSegundario }}>
                  {mensagemVazia || 'Nenhum dado disponível'}
                </TableCell>
              </TableRow>
            ) : (
              linhas.map((linha) => (
                <TableRow hover tabIndex={-1} key={linha.id} sx={{ '& .MuiTableCell-body': { padding: '8px' } }}>

                  {colunas.map((coluna) => {

                    if(coluna.key == 'acoes'){
                      return(
                        <TableCell align="center">
                          {onDeletar && (
                            <IconButton aria-label="delete" color="error" onClick={() => onDeletar(linha)}>
                              <DeleteIcon />
                            </IconButton>
                          )}
                        </TableCell>
                      )
                    }

                    if (coluna.key === 'quantidade') {
                      return (
                        <TableCell key={coluna.key}>
                          <TextField
                            type="number"
                            value={linha.quantidade}
                            size="small"
                            sx={{ width: '70px' }}
                            inputProps={{ min: 1 }}
                            onChange={(e) => {
                              const { valor, valorStr } = normalizarQuantidade(linha, e.target.value);
                              onAlterarQtd(linha, valor, valorStr);
                            }}
                          />
                        </TableCell>
                      );
                    }

                    if (coluna.key === 'valorDeVenda') {
                      return (
                        <TableCell key={coluna.key}>
                          <TextField
                            type="number"
                            value={linha.valorDeVenda}
                            size="small"
                            sx={{ width: '90px' }}
                            inputProps={{ step: 0.01, min: 0 }}
                            onChange={(e) => {
                              const { valor, valorStr } = normalizarValor(linha, e.target.value);
                              onAlterarValor(linha, valor, valorStr);
                            }}
                          />
                        </TableCell>
                      );
                    }

                    return <TableCell key={coluna.key}>{linha[coluna.key]}</TableCell>;
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

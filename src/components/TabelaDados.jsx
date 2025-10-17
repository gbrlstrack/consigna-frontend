import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Box, useTheme } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { BotaoVariante } from './BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Margin } from '@mui/icons-material';

export function TabelaDados({ colunas, linhas, onEditar, onDeletar, onAdicionar, mensagemVazia }) {
  const tema = useTheme();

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
            {(linhas || []).length === 0 ? (
              <TableRow>
                <TableCell colSpan={colunas.length + 1} align="center" sx={{ padding: '20px', fontStyle: 'italic', color: tema.palette.corTextoSegundario }}>
                  {mensagemVazia || 'Nenhum dado disponível'}
                </TableCell>
              </TableRow>
            ) : (
              linhas.map((linha) => (
                <TableRow hover tabIndex={-1} key={linha.id} sx={{ '& .MuiTableCell-body': { padding: '8px' } }}>
                  {colunas.map((coluna) => {

                    if(coluna.key === 'acoes'){
                      return(
                        <TableCell align='center'>
                    
                          {onEditar && (
                            <IconButton aria-label="edit" color="primary" onClick={() => onEditar(linha)}>
                              <EditIcon />
                            </IconButton>
                          )}

                          {onDeletar && (
                            <IconButton aria-label="delete" color="error" onClick={() => onDeletar(linha)}>
                              <DeleteIcon />
                            </IconButton>
                          )}

                          {onAdicionar && (
                            <BotaoVariante
                              variacaoBotao="botaoPadrao"
                              startIcon={<AddCircleOutlineIcon />}
                              sx={{ width: '100px', height: '30px' }}
                              onClick={() => onAdicionar(linha)}
                            >
                              ADD
                            </BotaoVariante>
                          )}
                        </TableCell>
                      )
                    }


                    const value = linha[coluna.key];
                    return <TableCell key={coluna.key}>{value}</TableCell>;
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

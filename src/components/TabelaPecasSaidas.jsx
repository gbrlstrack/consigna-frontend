import React from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  IconButton, TextField, useTheme
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export function TabelaPecasSaidas({ colunas, linhas, onAlterarQtd, onAlterarValor, onDeletar, mensagemVazia }) {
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
                            onChange={(e) => onAlterarQtd(linha, parseInt(e.target.value) || 1)}
                          />
                        </TableCell>
                      );
                    }

                    if (coluna.key === 'valor') {
                      return (
                        <TableCell key={coluna.key}>
                          <TextField
                            type="number"
                            value={linha.valor}
                            size="small"
                            sx={{ width: '90px' }}
                            inputProps={{ step: 0.01, min: 0 }}
                            onChange={(e) => onAlterarValor(linha, parseFloat(e.target.value) || 0)}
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

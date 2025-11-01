import React from 'react'; 
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Box, useTheme, TableFooter } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { BotaoVariante } from './BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Margin } from '@mui/icons-material';
import { TablePagination } from '@mui/material';
import { Visibility } from '@mui/icons-material';

export function TabelaDados({ colunas, linhas, total, pagina, setPagina, tamanhoPagina, setTamanhoPagina,
  onEditar, onDeletar, onAdicionar, onVisualizar, paginacao, mensagemVazia }) {

  const tema = useTheme();

  return (
    <Paper sx={{ width: '98%', overflow: 'hidden', backgroundColor: tema.palette.corSegundaria, marginBlockEnd:'25px' }}>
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
                        <TableCell align='center' key={'acoes'}>
                    
                          {onEditar && (
                            <IconButton aria-label="edit" color={tema.palette.corTextoPrimario} onClick={() => onEditar(linha)}>
                              <EditIcon />
                            </IconButton>
                          )}

                          {onVisualizar && (
                            <IconButton aria-label="visualizar" color={tema.palette.corTextoPrimario} onClick={() => onVisualizar(linha)}>
                              <Visibility />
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

      {paginacao && (
        <TablePagination
          component="div"
          count={total}       
          page={pagina}
          onPageChange={(e, novaPagina) => setPagina(novaPagina)}
          rowsPerPage={tamanhoPagina}
          onRowsPerPageChange={(e) => {
            setTamanhoPagina(parseInt(e.target.value, 10));
            setPagina(0);
          }}
          labelRowsPerPage="Por página:"
          rowsPerPageOptions={[10, 20, 50]}
        /> 
      )}

    </Paper>
  );
}

import { useState } from 'react';
import { Typography, Box } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BotaoVariante } from '../../components/BotaoVariante';
import { ModalRelatoriosSaidas } from '../../components/ModalRelatoriosSaidas';
import { ModalRelatoriosEntradas } from '../../components/ModalRelatoriosEntradas';
import { ModalRelatoriosPecas } from '../../components/ModalRelatoriosPecas';
import { ModalRelatoriosConsignatarios } from '../../components/ModalRelatoriosConsignatarios';

export function TelaRelatorios() {

  const [modalSaidasOpen, setModalSaidasOpen] = useState(false);
  const [modalEntradasOpen, setModalEntradasOpen] = useState(false);
  const [modalPecasOpen, setModalPecasOpen] = useState(false);
  const [modalConsignatarioOpen, setModalConsignatarioOpen] = useState(false);


  const handleAbrirModalSaidas = () => setModalSaidasOpen(true);
  const handleFecharModalSaidas = () => setModalSaidasOpen(false);


  const handleAbrirModalEntradas = () => setModalEntradasOpen(true);
  const handleFecharModalEntradas = () => setModalEntradasOpen(false);


  const handleAbrirModalConsignatarios = () => setModalConsignatarioOpen(true);
  const handleFecharModalConsignatarios = () => setModalConsignatarioOpen(false);


  const handleAbrirModalPecas = () => setModalPecasOpen(true);
  const handleFecharModalPecas = () => setModalPecasOpen(false);

  // Provisório, ainda não faz nada
   const handleAplicarFiltrosSaidas = (filtros) => {
    console.log("Filtros aplicados (Saídas):", filtros);
    const query = new URLSearchParams(filtros).toString();
    window.open(`/relatorio-saidas.pdf?${query}`, '_blank');
  };

   const handleAplicarFiltrosEntradas = (filtros) => {
    console.log("Filtros aplicados (Entradas):", filtros);
    const query = new URLSearchParams(filtros).toString();
    window.open(`/relatorio-entradas.pdf?${query}`, '_blank');
  };

  const handleAplicarFiltrosConsignatario = (filtros) => {
    console.log("Filtros aplicados (Consignatários):", filtros);
    const query = new URLSearchParams(filtros).toString();
    window.open(`/relatorio-consignatarios.pdf?${query}`, '_blank');
  };

  const handleAplicarFiltrosPecas = (filtros) => {
    console.log("Filtros aplicados (Peças):", filtros);
    const query = new URLSearchParams(filtros).toString();
    window.open(`/relatorio-pecas.pdf?${query}`, '_blank');
  };

  return (
    <TelaLayoutBase titulo={'RELATÓRIOS'} subtitulo={'/INFORMAÇÕES'}>
      <Box display="flex" flexDirection="column" gap={3}>

        <Box display="flex" flexWrap="wrap" gap={2}>
          <BotaoVariante variacaoBotao="botaoPadrao" onClick={handleAbrirModalSaidas}
            sx={{
                  width: 460,
                  height: 141,
                  fontSize: 32,
                  fontWeight: "bold",
                }}
           > RELATÓRIO DE SAÍDAS
          </BotaoVariante>


          <BotaoVariante variacaoBotao="botaoPadrao" onClick={handleAbrirModalEntradas}
            sx={{
                  width: 460,
                  height: 141,
                  fontSize: 32,
                  fontWeight: "bold",
                }}
           > RELATÓRIO DE ENTRADAS
          </BotaoVariante>

          <BotaoVariante variacaoBotao="botaoPadrao" onClick={handleAbrirModalPecas}
             sx={{
                  width: 460,
                  height: 141,
                  fontSize: 32,
                  fontWeight: "bold",
                }}
            > RELATÓRIO DE PEÇAS
          </BotaoVariante>

          <BotaoVariante variacaoBotao="botaoPadrao" onClick={() => {}}
              sx={{
                  width: 460,
                  height: 141,
                  fontSize: 32,
                  fontWeight: "bold",
                }}
            > EMISSÃO DE CÓDIGO DE BARRAS
          </BotaoVariante>

          <BotaoVariante variacaoBotao="botaoPadrao" onClick={handleAbrirModalConsignatarios}
              sx={{
                  width: 460,
                  height: 141,
                  fontSize: 32,
                  fontWeight: "bold",
                }}
            > RELATÓRIO DE CONSIGNATÁRIOS
          </BotaoVariante>
        </Box>

        <ModalRelatoriosSaidas
          open={modalSaidasOpen}
          onClose={handleFecharModalSaidas}
          onApply={handleAplicarFiltrosSaidas}
        />

        <ModalRelatoriosEntradas
          open={modalEntradasOpen}
          onClose={handleFecharModalEntradas}
          onApply={handleAplicarFiltrosEntradas}
        />

        <ModalRelatoriosConsignatarios
          open={modalConsignatarioOpen}
          onClose={handleFecharModalConsignatarios}
          onApply={handleAplicarFiltrosConsignatario}
        />


        <ModalRelatoriosPecas
          open={modalPecasOpen}
          onClose={handleFecharModalPecas}
          onApply={handleAplicarFiltrosPecas}
        />
      </Box>
    </TelaLayoutBase>
  );
}

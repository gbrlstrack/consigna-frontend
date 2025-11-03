import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Dialog, DialogTitle, DialogContent, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function HelpModal() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const helpTexts = {
    "/login": [
      "Tela de login do sistema.",
      "Informe suas credenciais de acesso e clique em 'Entrar'.",
      "Se esquecer sua senha, clique em 'Esqueci minha senha'."
    ],
    "/consignatarios": [
      "Aqui você pode visualizar e gerenciar os consignatários cadastrados.",
      "Use o botão 'NOVO' para criar um novo registro.",
      "Use a barra de pesquisa para pesquisar consignatários específicos.",
      "Os botões de lixeira e lápis servem, respectivamente, para editar e excluir consignatários individualmente.",
    ],
    "/lotes": [
      "Lista de lotes cadastrados no sistema.",
      "Aqui você pode adicionar, visualizar ou excluir lotes existentes.",
      "Utilize a barra de pesquisa para pesquisar lotes específicos.",
      "Clique em 'NOVO' para adicionar um novo lote.",
      "É possível também selecionar um filtro para ordenar os lotes como preferir clicando na seta no lado direito da caixa de 'Ordenar por:'",
      "Clique no botão de 'Filtros' caso deseje personalizar os lotes exibidos.",
      "Os botões de lixeira servem para excluir lotes individualmente.",
    ],
    "/novo-lote": [
      "Selecione o consignatário correspondente ao lote que será inserido",
      "Adicione peças com o botão 'Adicionar Peças'",
      "O espaço 'Data de Entrada' é automaticamente preenchido com a data atual.",
      "Abaixo são exibidas as peças adicionadas ao lote. Clique nos botões de lixeira e lápis para, respectivamente, remover e editar peças, individualmente.",
      "'Quantidade de peças' exibe a quantidade atual de peças no lote.",
      "Clique em 'Limpar' caso queira remover todas as peças do lote ou em 'Salvar' caso queira concluir o registro do lote."
    ],
    "/relatorios": [
      "Gere relatórios personalizados de entradas, saídas, peças e consignatários.",
      "Selecione filtros e clique em 'Aplicar' para gerar o relatório em PDF.",
      "O relatório será aberto em uma nova aba.",
    ],
    "/saidas": [
      "Gerencie as saídas de peças e as disponíveis no sistema.",
      "Use a barra de pesquisa para localizar as peças disponíveis.",
      "Abaixo, temos o 'Registro da Saída' que exibe as peças selecionadas.",
      "Remova peças individualmente com o botão de lixeira.",
      "Selecione o Tipo da Saída, se é Venda ou Retorno.",
      "Clique em 'Salvar' para salvar o registro no sistema ou em 'Limpar' para limpar tudo caso necessário.",
      "É possível visualizar o valor total do registro no canto inferior esquerdo."
    ],
    "/usuarios": [
      "Gerencie usuários do sistema.",
      "Clique em 'NOVO' para adicionar um novo acesso.",
      "Os botões de lixeira e lápis servem, respectivamente, para editar e excluir usuários individualmente. Somente pessoas com permissão podem editar ou excluir usuários.",
    ],
  };

  const content = helpTexts[location.pathname] || [
    "Ajuda geral do sistema.",
    "Navegue pelos módulos usando o menu lateral.",
    "Pressione F1 em qualquer tela para abrir este guia.",
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "F1") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        Ajuda
        <IconButton onClick={() => setOpen(false)}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        {content.map((text, index) => (
          <Typography key={index} gutterBottom>{text}</Typography>
        ))}
      </DialogContent>
    </Dialog>
  );
}

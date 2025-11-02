import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import logo from '../assets/logoConsigna.svg';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import InventoryIcon from '@mui/icons-material/Inventory';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DescriptionIcon from '@mui/icons-material/Description';
import { BotaoVariante } from "./BotaoVariante";
import { useMenuLateralContext } from "../contexts/MenuLateralContext";
import { MenuItem } from "./MenuItem";
import { useNavigate } from "react-router-dom";


export function MenuLateral( {children}) {
    const tema = useTheme();
    const MenorSm = useMediaQuery(tema.breakpoints.down('sm'));
    const navegacao = useNavigate();
    const { DrawerAberto, togleDrawerAberto } = useMenuLateralContext();

    const logoff = () => {
        localStorage.removeItem("token");
        navegacao('/login');
    };

    return (
        <>
        <Drawer open={DrawerAberto} variant={MenorSm ? 'temporary' : 'permanent'}>
            <Box width={tema.spacing(29)} height='100%' sx={{backgroundColor: tema.palette.corLateral, color:tema.palette.corTextoLateral}}
            display={'flex'} flexDirection={'column'}>

                <Box width={'100%'} height={tema.spacing(12)} display={'flex'} justifyContent={'center'}>
                    <img src={logo} width={150}></img>
                </Box> 

                <Box flex={'1'}>
                    <List component={'nav'}>

                        <MenuItem label={'Consignatários'} icone={<PersonAddIcon></PersonAddIcon>} para='/consignatarios'
                        onClick={MenorSm ? togleDrawerAberto : undefined}></MenuItem>

                        <MenuItem label={'Lotes'} icone={<InventoryIcon></InventoryIcon>} para='/lotes'
                        onClick={MenorSm ? togleDrawerAberto : undefined}></MenuItem>

                        <MenuItem label={'Saídas'} icone={<ExitToAppIcon></ExitToAppIcon>} para='/saidas'
                        onClick={MenorSm ? togleDrawerAberto : undefined}></MenuItem>

                        <MenuItem label={'Usuário'} icone={<AccountCircleIcon></AccountCircleIcon>} para='/usuarios'
                        onClick={MenorSm ? togleDrawerAberto : undefined}></MenuItem>

                        <MenuItem label={'Relatórios'} icone={<DescriptionIcon></DescriptionIcon>} para='/relatorios'
                        onClick={MenorSm ? togleDrawerAberto : undefined}></MenuItem>

                    </List>
                </Box> 

                <Box sx={{marginTop: 'auto'}}> 
                    <BotaoVariante variacaoBotao='botaoPadrao' size='large' 
                    sx={{width:'150px', mx: 'auto', display: 'block', marginBottom:'20px'}}
                    onClick={logoff}>SAIR</BotaoVariante>
                </Box>
            </Box>
        </Drawer>

         <Box height={'100vh'} marginLeft={MenorSm ? 0 : tema.spacing(34)}>
            { children }
         </Box>
        </>   
    );
}
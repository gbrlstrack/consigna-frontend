import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import { RotasApp } from './routes/index.jsx';
import { MenuLateralProvider } from './provider/MenuLateralProvider.jsx';
import { AppLayout } from './layouts/AppLayout.jsx';
import { Toaster } from 'react-hot-toast';

const theme = createTheme({
  typography: {
    fontFamily: 'Poppins, sans-serif',
  },
  palette: {
    corTextoPrimario: '#755501',
    corTextoSegundario: '#000000',
    corTextoLateral: '#FFFFFF',
    corPrimaria: '#02732A',
    corSegundaria: '#D5EABE',
    corLateral: '#000000',
    corBotaoSalvar: '#02732A',
    corBotaoCancelar: '#FF0000', 
    background: {
      default: '#F3F3F3',
    }
  },
});



ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <BrowserRouter>
      <CssBaseline />

      <MenuLateralProvider>
        <AppLayout>
          <RotasApp />
          <Toaster position="bottom-center" reverseOrder={false} />
        </AppLayout>
      </MenuLateralProvider>
      
    </BrowserRouter>
  </ThemeProvider>
);

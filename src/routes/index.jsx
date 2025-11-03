import { Routes, Route, Navigate } from 'react-router-dom';
import { TelaLogin } from '../pages/login/index.jsx';
import { TelaConsignatarios } from '../pages/consignatarios/index.jsx';
import { TelaLotes } from '../pages/lotes/index.jsx';
import { TelaSaidas } from '../pages/saidas/index.jsx';
import { TelaUsuarios } from '../pages/usuarios/index.jsx';
import { TelaRelatorios } from '../pages/relatorios/index.jsx';
import { TelaNovoLote } from '../pages/novo-lote/index.jsx';
import { TelaEditarLote } from '../pages/editar-lote/index.jsx';
import HelpModal from '../components/HelpModal.jsx';

export const RotasApp = () => {
    return (
        <>
            <Routes>
                <Route path="/login" element={<TelaLogin />} />
                <Route path="/consignatarios" element={<TelaConsignatarios />} />
                <Route path="/lotes" element={<TelaLotes />} />
                <Route path="/saidas" element={<TelaSaidas />} />
                <Route path="/usuarios" element={<TelaUsuarios />} />
                <Route path="/relatorios" element={<TelaRelatorios />} />
                <Route path="/novo-lote" element={<TelaNovoLote />} />
                <Route path="/editar-lote/:id" element={<TelaEditarLote />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>

            <HelpModal />
        </>
    );
};

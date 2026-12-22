import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import '@fontsource-variable/inter';
import './styles/tokens.css';
import './styles/base.css';
import { ThemeProvider } from './lib/theme';
import { ToastProvider } from './ui';
import { AppShell } from './layout/AppShell';
import NotFoundPage from './pages/NotFoundPage';
import './pages/pages.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Routes>
            <Route path="/" element={<Navigate to="/overview/dashboard" replace />} />
            <Route path="/:section/:page" element={<AppShell />} />
            <Route path="/:section" element={<AppShell />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
);

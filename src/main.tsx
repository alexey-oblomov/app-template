import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initErrorTracking } from './lib/errors';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Не найден контейнер #root');

// Без VITE_SENTRY_DSN функция молча выходит: SDK не грузится.
void initErrorTracking();

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
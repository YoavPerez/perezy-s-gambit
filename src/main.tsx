import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource/poppins/latin-800.css';
import App from './App';
import { setupNative } from './native';
import { syncLineVersions } from './logic/lineVersions';
import { loadMotivations } from './logic/motivation';
import { setupTheme } from './logic/theme';
import './index.css';

setupTheme();
setupNative();
syncLineVersions();
// The why-notes lookup is built in a background worker, so it's ready by the time a lesson shows a move.
loadMotivations();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

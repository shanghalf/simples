import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/im-fell-english/400.css';
import '@fontsource/im-fell-english/400-italic.css';
import '@fontsource-variable/hanken-grotesk';
// IM Fell English has no Vietnamese accents; this serif stands in for it in Vietnamese.
import '@fontsource-variable/eb-garamond/wght.css';
import '@fontsource-variable/eb-garamond/wght-italic.css';
import 'leaflet/dist/leaflet.css';
import './styles.css';
import { App } from './App.tsx';
import { LocationProvider } from './lib/location.tsx';
import { LangProvider } from './i18n/index.tsx';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <LangProvider>
        <LocationProvider>
          <App />
        </LocationProvider>
      </LangProvider>
    </BrowserRouter>
  </StrictMode>,
);

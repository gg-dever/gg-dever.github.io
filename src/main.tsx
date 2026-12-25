import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// the build pre-renders the page into #root (for SEO and link previews); hydrate it
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

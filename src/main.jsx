import './utils/motion';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App.jsx';
import { homepage } from './site/data';

const root = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;

if (root.dataset.prerendered === '/') hydrateRoot(root, app);
else {
  document.title = homepage.title;
  createRoot(root).render(app);
}

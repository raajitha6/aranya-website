import { renderToString } from 'react-dom/server';
import App from '../App';
import { homepageMetadata } from './seo';

export function renderHomepage() {
  return { body: renderToString(<App />), ...homepageMetadata() };
}

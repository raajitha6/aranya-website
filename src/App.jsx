import Homepage from './components/Homepage';
import PageRoute, { PAGE_PATHS } from './pages/PageRoute';

export default function App() {
  const path =
    typeof window === 'undefined'
      ? '/'
      : window.location.pathname.replace(/\/$/, '') || '/';

  if (path === '/' || path === '/index.html') {
    return <Homepage />;
  }

  if (PAGE_PATHS.some(([href]) => href === path)) {
    return <PageRoute path={path} />;
  }

  return <Homepage />;
}
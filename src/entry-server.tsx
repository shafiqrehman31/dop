import { renderToString } from 'react-dom/server';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';

export function render(url: string): string {
  return renderToString(
    <ErrorBoundary>
      <App initialPath={url} />
    </ErrorBoundary>
  );
}

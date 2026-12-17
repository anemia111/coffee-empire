import { createRoot } from 'react-dom/client';
import './deployment/foundation.css';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

createRoot(root).render(
  <main>
    <h1>PROJECT COFFEE EMPIRE</h1>
    <p>公開基盤の確認ページ</p>
  </main>,
);

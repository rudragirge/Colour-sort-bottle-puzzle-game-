import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', async () => {
      try {
        const res = await fetch('/sw.js', { redirect: 'manual' });
        if (res.ok && res.type !== 'opaqueredirect' && !res.redirected) {
          await navigator.serviceWorker.register('/sw.js', { scope: '/' });
        }
      } catch {
        // Skip service worker registration when served behind an auth redirect or unsupported origin
      }
    });
  } else {
    // Clean up any previously registered dev-sw.js worker in dev mode
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => {
        regs.forEach((reg) => {
          if (reg.active?.scriptURL.includes('dev-sw.js')) {
            reg.unregister().catch(() => {});
          }
        });
      })
      .catch(() => {});
  }
}

createRoot(document.getElementById('root')!).render(<App />);

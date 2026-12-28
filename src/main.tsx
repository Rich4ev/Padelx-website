import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {RouterProvider} from './lib/router';
import {CartProvider} from './lib/cartContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <RouterProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </RouterProvider>
);

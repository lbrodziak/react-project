import React from 'react';
import { createRoot } from 'react-dom/client'; // Notice the '/client' path
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';
import './index.css'; // Ensure your Tailwind styles load

// 1. Find the root element in your HTML
const container = document.getElementById('root');

// 2. Create a root. The "!" tells TS that the container definitely exists.
const root = createRoot(container!);

// 3. Render the app
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
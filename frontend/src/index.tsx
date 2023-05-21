import React from 'react';
import ReactDOM from 'react-dom/client';
import { HelloWorld } from "./components/hello_world/HelloWorld"
import './index.css';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <HelloWorld />
  </React.StrictMode>
);

/**
 * index.js: Entry point for the React application.
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css'; // basic styles from CSS file

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);

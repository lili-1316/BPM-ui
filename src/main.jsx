import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

import './index.css';

import useThemeStore from './store/useThemeStore';

const Root = () => {

  const darkMode =
    useThemeStore(
      (state) => state.darkMode
    );

  return (
    <div className={darkMode ? 'dark' : ''}>
      <App />
    </div>
  );
};

ReactDOM.createRoot(
  document.getElementById('root')
).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
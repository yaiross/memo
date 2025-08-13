import ReactDOM from "react-dom";
import App from "./App";
import React from 'react';

// Import global css
import "@/styles/general.scss";
import "@/styles/reset.scss";
import "@/styles/themes.css";

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

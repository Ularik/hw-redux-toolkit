import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import { store } from "./app/store.ts";
import { Provider } from "react-redux";
import CssBaseline from "@mui/material/CssBaseline";


createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ToastContainer />
    <CssBaseline />
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>,
);

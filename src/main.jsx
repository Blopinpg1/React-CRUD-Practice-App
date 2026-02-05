import "./index.css";
import App from "./App.jsx";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Context from "./utils/Context.jsx";
import { ToastContainer } from 'react-toastify';


ReactDOM.createRoot(document.querySelector("#container")).render(
  <Context>
  <BrowserRouter>
    <App />
     <ToastContainer />
  </BrowserRouter>
  </Context>
  
);

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { BoardProvider } from "./context/BoardContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BoardProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </BoardProvider>
  </React.StrictMode>
);

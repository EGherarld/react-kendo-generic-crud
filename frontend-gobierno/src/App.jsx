/**
 * @file App.jsx
 * @description Punto de entrada principal de la aplicación.
 */
import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "@progress/kendo-theme-default/dist/all.css";

import { EntityPage } from "./pages/EntityPage";
import { entityConfig } from "./config/entityConfig";

export default function App() {
  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "40px auto",
        fontFamily: "sans-serif",
      }}
    >
      {/* Inyectamos la configuración a la página principal */}
      <EntityPage config={entityConfig} />

      {/* Contenedor global para los mensajes flotantes de éxito/error */}
      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}

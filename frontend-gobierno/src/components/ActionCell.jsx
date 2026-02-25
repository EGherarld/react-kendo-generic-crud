/**
 * @file ActionCell.jsx
 * @description Celda personalizada para Kendo Grid usando el patrón Factory.
 * @package GobiernoFrontend
 */
import React from "react";
import { Button } from "@progress/kendo-react-buttons";

/**
 * @description Patrón Factory oficial de Telerik para inyectar handlers en celdas.
 * @param {Function} onView
 * @param {Function} onEdit
 * @param {Function} onDelete
 * @returns {Function} Componente Celda
 */
export const CustomActionCellFactory = (onView, onEdit, onDelete) => {
  return function ActionCell(props) {
    // Si no es una fila de datos (ej. es el header), no renderizamos nada
    if (props.rowType !== "data") return <td />;

    return (
      <td className="k-command-cell">
        <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
          <Button
            themeColor="info"
            icon="eye"
            onClick={() => onView(props.dataItem)}
          >
            Ver
          </Button>
          <Button
            themeColor="primary"
            icon="edit"
            onClick={() => onEdit(props.dataItem)}
          >
            Editar
          </Button>
          <Button
            themeColor="error"
            icon="delete"
            onClick={() => onDelete(props.dataItem)}
          >
            Borrar
          </Button>
        </div>
      </td>
    );
  };
};

/**
 * @description Celda estática pura para formatear el Estado (Verde/Rojo).
 * @param {Object} props Props inyectadas por Kendo
 * @returns {JSX.Element}
 */
export const StatusCell = (props) => {
  if (props.rowType !== "data") return <td />;

  const isActivo = props.dataItem[props.field];

  return (
    <td style={{ textAlign: "center", verticalAlign: "middle" }}>
      <span
        style={{
          padding: "4px 12px",
          borderRadius: "12px",
          fontWeight: "bold",
          fontSize: "0.85rem",
          backgroundColor: isActivo ? "#d1e7dd" : "#f8d7da",
          color: isActivo ? "#0f5132" : "#842029",
        }}
      >
        {isActivo ? "Activo" : "Inactivo"}
      </span>
    </td>
  );
};

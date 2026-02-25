/**
 * @file GenericGrid.jsx
 * @description Tabla genérica 100% funcional.
 * @package GobiernoFrontend
 */
import React, { useMemo } from "react";
import { Grid, GridColumn, GridToolbar } from "@progress/kendo-react-grid";
import { Button } from "@progress/kendo-react-buttons";
import { CustomActionCellFactory, StatusCell } from "./ActionCell";

export const GenericGrid = ({
  data,
  columns,
  onView,
  onEdit,
  onDelete,
  onCreate,
}) => {
  /**
   * @description Congelamos la celda en memoria para que Kendo NO la borre.
   * ESTA ES LA MAGIA QUE FALTABA.
   */
  const ActionCell = useMemo(
    () => CustomActionCellFactory(onView, onEdit, onDelete),
    [onView, onEdit, onDelete],
  );

  return (
    <Grid data={data} style={{ height: "500px" }}>
      <GridToolbar>
        <Button themeColor="success" onClick={onCreate}>
          ➕ Nuevo Registro
        </Button>
      </GridToolbar>

      {/* Renderizado dinámico de las columnas de configuración */}
      {columns.map((col) => {
        // Si el tipo es boolean (Estado), inyectamos la StatusCell pura
        if (col.type === "boolean") {
          return (
            <GridColumn
              key={col.field}
              field={col.field}
              title={col.title}
              width={col.width}
              cell={StatusCell}
            />
          );
        }

        // Columnas normales
        return (
          <GridColumn
            key={col.field}
            field={col.field}
            title={col.title}
            width={col.width}
            format={col.format}
          />
        );
      })}

      {/* Columna estática de acciones. Usamos un field ficticio por seguridad de Kendo */}
      <GridColumn
        field="acciones"
        title="Acciones"
        width="280px"
        cell={ActionCell}
      />
    </Grid>
  );
};

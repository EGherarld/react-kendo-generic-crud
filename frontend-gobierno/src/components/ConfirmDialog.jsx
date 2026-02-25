/**
 * @file ConfirmDialog.jsx
 * @description Componente modal para confirmar acciones críticas (ej. Eliminar).
 */
import React from "react";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";

/**
 * Componente ConfirmDialog
 *
 * @param object props Propiedades del componente.
 * @return JSX.Element|null
 */
export const ConfirmDialog = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
}) => {
  if (!visible) return null;

  return (
    <Dialog title={title} onClose={onCancel}>
      <p style={{ margin: "25px", textAlign: "center", fontSize: "1.1rem" }}>
        {message}
      </p>
      <DialogActionsBar>
        <button
          className="k-button k-button-md k-rounded-md k-button-solid-base"
          onClick={onCancel}
        >
          Cancelar
        </button>
        <button
          className="k-button k-button-md k-rounded-md k-button-solid-error"
          onClick={onConfirm}
        >
          Sí, eliminar
        </button>
      </DialogActionsBar>
    </Dialog>
  );
};

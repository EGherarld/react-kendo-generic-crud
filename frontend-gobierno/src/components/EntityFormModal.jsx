/**
 * @file EntityFormModal.jsx
 * @description Modal dinámico que renderiza campos de formulario según metadatos.
 */
import React from "react";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import { Form, Field, FormElement } from "@progress/kendo-react-form";
import { Input, Checkbox } from "@progress/kendo-react-inputs";
import { DatePicker } from "@progress/kendo-react-dateinputs";

/**
 * Componente EntityFormModal
 *
 * @param object props Propiedades del componente.
 * @return JSX.Element|null
 */
export const EntityFormModal = ({
  visible,
  mode,
  entityName,
  formFields,
  item,
  onSave,
  onClose,
}) => {
  if (!visible) return null;

  const isReadOnly = mode === "view";

  const titles = {
    create: `Nuevo ${entityName}`,
    edit: `Editar ${entityName}`,
    view: `Detalles de ${entityName}`,
  };

  return (
    <Dialog title={titles[mode]} onClose={onClose}>
      <Form
        initialValues={item}
        onSubmit={onSave}
        render={(formRenderProps) => (
          <FormElement style={{ width: "450px", padding: "10px" }}>
            {formFields.map((field, idx) => {
              let Component = Input;
              if (field.type === "date") Component = DatePicker;
              if (field.type === "boolean") Component = Checkbox;

              return (
                <div key={idx} style={{ marginBottom: "1.2rem" }}>
                  <Field
                    id={field.name}
                    name={field.name}
                    label={field.label}
                    component={Component}
                    disabled={isReadOnly}
                    required={field.required}
                    format={field.type === "date" ? "dd/MM/yyyy" : undefined}
                    style={{ width: "100%" }}
                  />
                </div>
              );
            })}

            <DialogActionsBar>
              <button
                className="k-button k-button-md k-rounded-md k-button-solid-base"
                type="button"
                onClick={onClose}
              >
                {isReadOnly ? "Cerrar" : "Cancelar"}
              </button>
              {!isReadOnly && (
                <button
                  className="k-button k-button-md k-rounded-md k-button-solid-primary"
                  type="submit"
                  disabled={!formRenderProps.allowSubmit}
                >
                  Guardar
                </button>
              )}
            </DialogActionsBar>
          </FormElement>
        )}
      />
    </Dialog>
  );
};

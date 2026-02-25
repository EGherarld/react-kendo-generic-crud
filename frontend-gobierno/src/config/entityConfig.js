/**
 * @file entityConfig.js
 * @description Configuración de metadatos para la entidad.
 * Define los endpoints, columnas de la grilla y campos del formulario.
 *
 * @author Emmanuel Martínez
 */
export const entityConfig = {
  entityName: "Ciudadano",
  apiEndpoint: "http://localhost:5200/api/ciudadano",

  /**
   * @var array Configuración de columnas para Kendo Grid
   */
  columns: [
    { field: "id", title: "ID", width: "80px", type: "number" },
    { field: "nombreCompleto", title: "Nombre Completo", type: "text" },
    { field: "dui", title: "DUI", width: "130px", type: "text" },
    {
      field: "fechaNacimiento",
      title: "F. Nacimiento",
      width: "150px",
      type: "date",
      format: "{0:d}",
    },
    { field: "estado", title: "Estado", width: "100px", type: "boolean" },
  ],

  /**
   * @var array Configuración de campos para el formulario dinámico
   */
  formFields: [
    {
      name: "nombreCompleto",
      label: "Nombre Completo",
      type: "text",
      required: true,
    },
    { name: "dui", label: "DUI", type: "text", required: true },
    {
      name: "fechaNacimiento",
      label: "Fecha de Nacimiento",
      type: "date",
      required: true,
    },
    {
      name: "estado",
      label: "¿Registro Activo?",
      type: "boolean",
      required: false,
    },
  ],
};

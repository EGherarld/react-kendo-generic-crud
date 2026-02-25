/**
 * @file EntityPage.jsx
 * @description Página principal que agrupa el Grid, los Modales y la Lógica de Negocio.
 */
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { GenericGrid } from "../components/GenericGrid";
import { EntityFormModal } from "../components/EntityFormModal";
import { ConfirmDialog } from "../components/ConfirmDialog";
import apiService from "../services/apiService";

/**
 * Componente EntityPage
 *
 * @param object props Propiedades del componente (configuración inyectada).
 * @return JSX.Element
 */
export const EntityPage = ({ config }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Estados para Modales
  const [modalConfig, setModalConfig] = useState({
    visible: false,
    mode: "",
    item: null,
  });
  const [deleteDialog, setDeleteDialog] = useState({
    visible: false,
    item: null,
  });

  /**
   * Carga inicial de datos.
   */
  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await apiService.getAll(config.apiEndpoint);
      // Parsear fechas dinámicamente según configuración
      const parsedData = result.map((item) => {
        let formatted = { ...item };
        config.columns.forEach((col) => {
          if (col.type === "date" && formatted[col.field]) {
            formatted[col.field] = new Date(formatted[col.field]);
          }
        });
        return formatted;
      });
      setData(parsedData);
    } catch (error) {
      toast.error("Error al cargar los datos. Verifique la conexión.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.apiEndpoint]);

  /**
   * @description Abre el modal en modo creación con un objeto vacío.
   */
  const handleOpenCreate = () => {
    let emptyItem = {};
    config.formFields.forEach((f) => {
      emptyItem[f.name] =
        f.type === "boolean" ? true : f.type === "date" ? new Date() : "";
    });
    setModalConfig({ visible: true, mode: "create", item: emptyItem });
  };

  /**
   * @description Abre el modal en modo visualización o edición.
   */
  const handleOpenAction = (item, mode) => {
    setModalConfig({ visible: true, mode, item });
  };

  /**
   * @description Procesa el guardado (POST/PUT).
   */
  const handleSave = async (formData) => {
    setLoading(true);
    try {
      if (modalConfig.mode === "edit") {
        await apiService.update(config.apiEndpoint, formData.id, formData);
        toast.success("Registro actualizado exitosamente.");
      } else {
        await apiService.create(config.apiEndpoint, formData);
        toast.success("Registro creado exitosamente.");
      }
      setModalConfig({ visible: false, mode: "", item: null });
      fetchData();
    } catch (error) {
      toast.error("Error al guardar el registro.");
    } finally {
      setLoading(false);
    }
  };

  /**
   * @description Procesa la eliminación tras la confirmación.
   */
  const confirmDelete = async () => {
    setLoading(true);
    try {
      await apiService.delete(config.apiEndpoint, deleteDialog.item.id);
      toast.success("Registro eliminado exitosamente.");
      setDeleteDialog({ visible: false, item: null });
      fetchData();
    } catch (error) {
      toast.error("Error al eliminar el registro.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <h2
        style={{
          borderBottom: "2px solid #0056b3",
          paddingBottom: "10px",
          color: "#333",
          marginBottom: "20px",
        }}
      >
        🏢 Panel de Control: {config.entityName}
      </h2>

      {loading && (
        <div className="k-loading-mask">
          <span className="k-loading-image"></span>
        </div>
      )}

      <GenericGrid
        data={data}
        columns={config.columns}
        onCreate={handleOpenCreate}
        onView={(item) => handleOpenAction(item, "view")}
        onEdit={(item) => handleOpenAction(item, "edit")}
        onDelete={(item) => setDeleteDialog({ visible: true, item })}
      />

      <EntityFormModal
        visible={modalConfig.visible}
        mode={modalConfig.mode}
        entityName={config.entityName}
        formFields={config.formFields}
        item={modalConfig.item}
        onClose={() => setModalConfig({ visible: false, mode: "", item: null })}
        onSave={handleSave}
      />

      <ConfirmDialog
        visible={deleteDialog.visible}
        title="Confirmar Eliminación"
        message={`¿Está seguro de eliminar el registro seleccionado? Esta acción no se puede deshacer.`}
        onCancel={() => setDeleteDialog({ visible: false, item: null })}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

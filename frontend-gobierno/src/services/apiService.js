/**
 * @file apiService.js
 * @description Capa de servicio para abstraer las peticiones HTTP usando Axios.
 */
import axios from "axios";

/**
 * Clase ApiService
 * * Provee métodos genéricos para operaciones CRUD.
 */
class ApiService {
  /**
   * Obtiene todos los registros.
   *
   * @param string endpoint URL del recurso.
   * @return Promise<array>
   */
  async getAll(endpoint) {
    const response = await axios.get(endpoint);
    return response.data;
  }

  /**
   * Obtiene un registro por su ID.
   *
   * @param string endpoint URL del recurso.
   * @param int|string id Identificador único.
   * @return Promise<object>
   */
  async getById(endpoint, id) {
    const response = await axios.get(`${endpoint}/${id}`);
    return response.data;
  }

  /**
   * Crea un nuevo registro.
   *
   * @param string endpoint URL del recurso.
   * @param object data Payload a enviar.
   * @return Promise<object>
   */
  async create(endpoint, data) {
    const response = await axios.post(endpoint, data);
    return response.data;
  }

  /**
   * Actualiza un registro existente.
   *
   * @param string endpoint URL del recurso.
   * @param int|string id Identificador único.
   * @param object data Payload con los datos actualizados.
   * @return Promise<object>
   */
  async update(endpoint, id, data) {
    const response = await axios.put(`${endpoint}/${id}`, data);
    return response.data;
  }

  /**
   * Elimina un registro.
   *
   * @param string endpoint URL del recurso.
   * @param int|string id Identificador único.
   * @return Promise<void>
   */
  async delete(endpoint, id) {
    await axios.delete(`${endpoint}/${id}`);
  }
}

export default new ApiService();

using Microsoft.AspNetCore.Mvc;
using GobiernoBackend.Models;
using GobiernoBackend.Repositories;

namespace GobiernoBackend.Controllers;

/**
 * Controlador API para Ciudadanos
 *
 * @description Expone los endpoints HTTP para el CRUD de ciudadanos.
 * @route api/ciudadano
 */
[Route("api/[controller]")]
[ApiController]
public class CiudadanoController : ControllerBase
{
    /**
     * @var CiudadanoRepository Instancia del repositorio
     */
    private readonly CiudadanoRepository _repo;

    /**
     * Constructor del controlador
     *
     * @param IConfiguration config Configuración para extraer la conexión
     */
    public CiudadanoController(IConfiguration config)
    {
        string conexion = config.GetConnectionString("DefaultConnection");
        _repo = new CiudadanoRepository(conexion);
    }

    /**
     * GET: api/ciudadano
     * Obtiene la lista completa
     */
    [HttpGet]
    public IActionResult Get() => Ok(_repo.ObtenerTodos());

    /**
     * POST: api/ciudadano
     * Crea un nuevo registro
     */
    [HttpPost]
    public IActionResult Post([FromBody] Ciudadano ciudadano)
    {
        _repo.Crear(ciudadano);
        return Ok(new { mensaje = "Creado con éxito" });
    }

    /**
     * PUT: api/ciudadano/{id}
     * Actualiza un registro existente
     */
    [HttpPut("{id}")]
    public IActionResult Put(int id, [FromBody] Ciudadano ciudadano)
    {
        ciudadano.Id = id;
        _repo.Actualizar(ciudadano);
        return Ok(new { mensaje = "Actualizado con éxito" });
    }

    /**
     * DELETE: api/ciudadano/{id}
     * Elimina (desactiva) un registro
     */
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        _repo.Eliminar(id);
        return Ok(new { mensaje = "Eliminado con éxito" });
    }
}
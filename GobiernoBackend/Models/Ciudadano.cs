namespace GobiernoBackend.Models;

/**
 * Entidad Ciudadano
 *
 * @description Mapeo exacto de la tabla de la base de datos.
 * @package GobiernoBackend.Models
 */
public class Ciudadano
{
    /**
     * @var int Identificador único autoincrementable
     */
    public int Id { get; set; }

    /**
     * @var string Nombre completo del solicitante
     */
    public string NombreCompleto { get; set; } = string.Empty;

    /**
     * @var string Documento Único de Identidad
     */
    public string Dui { get; set; } = string.Empty;

    /**
     * @var DateTime Fecha de nacimiento para validaciones de edad
     */
    public DateTime FechaNacimiento { get; set; }

    /**
     * @var bool Estado lógico del registro (1 Activo, 0 Inactivo)
     */
    public bool Estado { get; set; }
}
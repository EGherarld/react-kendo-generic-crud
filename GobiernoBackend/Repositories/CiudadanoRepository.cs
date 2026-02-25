using System.Data;
using System.Data.SqlClient;
using GobiernoBackend.Models;

namespace GobiernoBackend.Repositories;

/**
 * Clase CiudadanoRepository
 *
 * @description Maneja la persistencia de datos usando ADO.NET puro.
 * @package GobiernoBackend.Repositories
 */
public class CiudadanoRepository
{
    /**
     * @var string Cadena de conexión a SQL Server
     */
    private readonly string _connectionString;

    /**
     * Constructor del repositorio
     *
     * @param string connectionString La cadena inyectada desde appsettings
     */
    public CiudadanoRepository(string connectionString)
    {
        _connectionString = connectionString;
    }

    /**
     * Obtiene todos los ciudadanos activos.
     *
     * @return List<Ciudadano> Lista de registros
     */
    public List<Ciudadano> ObtenerTodos()
    {
        var lista = new List<Ciudadano>();
        using (var con = new SqlConnection(_connectionString))
        {
            var query = "SELECT * FROM Ciudadanos WHERE Estado = 1";
            using (var cmd = new SqlCommand(query, con))
            {
                con.Open();
                using (var reader = cmd.ExecuteReader())
                {
                    while (reader.Read())
                    {
                        lista.Add(new Ciudadano
                        {
                            Id = Convert.ToInt32(reader["Id"]),
                            NombreCompleto = reader["NombreCompleto"].ToString(),
                            Dui = reader["Dui"].ToString(),
                            FechaNacimiento = Convert.ToDateTime(reader["FechaNacimiento"]),
                            Estado = Convert.ToBoolean(reader["Estado"])
                        });
                    }
                }
            }
        }
        return lista;
    }

    /**
     * Inserta un nuevo ciudadano en la BD.
     *
     * @param Ciudadano c Objeto con los datos a insertar
     * @return void
     */
    public void Crear(Ciudadano c)
    {
        using (var con = new SqlConnection(_connectionString))
        {
            var query = "INSERT INTO Ciudadanos (NombreCompleto, Dui, FechaNacimiento, Estado) VALUES (@Nombre, @Dui, @Fecha, @Estado)";
            using (var cmd = new SqlCommand(query, con))
            {
                cmd.Parameters.AddWithValue("@Nombre", c.NombreCompleto);
                cmd.Parameters.AddWithValue("@Dui", c.Dui);
                cmd.Parameters.AddWithValue("@Fecha", c.FechaNacimiento);
                cmd.Parameters.AddWithValue("@Estado", c.Estado);
                con.Open();
                cmd.ExecuteNonQuery();
            }
        }
    }

    /**
     * Actualiza un ciudadano existente.
     *
     * @param Ciudadano c Objeto con los datos actualizados
     * @return void
     */
    public void Actualizar(Ciudadano c)
    {
        using (var con = new SqlConnection(_connectionString))
        {
            var query = "UPDATE Ciudadanos SET NombreCompleto = @Nombre, Dui = @Dui, FechaNacimiento = @Fecha, Estado = @Estado WHERE Id = @Id";
            using (var cmd = new SqlCommand(query, con))
            {
                cmd.Parameters.AddWithValue("@Id", c.Id);
                cmd.Parameters.AddWithValue("@Nombre", c.NombreCompleto);
                cmd.Parameters.AddWithValue("@Dui", c.Dui);
                cmd.Parameters.AddWithValue("@Fecha", c.FechaNacimiento);
                cmd.Parameters.AddWithValue("@Estado", c.Estado);
                con.Open();
                cmd.ExecuteNonQuery();
            }
        }
    }

    /**
     * Elimina lógicamente a un ciudadano (Soft Delete).
     *
     * @param int id Identificador del ciudadano
     * @return void
     */
    public void Eliminar(int id)
    {
        using (var con = new SqlConnection(_connectionString))
        {
            // OJO: Nunca hacer DELETE FROM, siempre cambiar estado (Soft Delete)
            var query = "UPDATE Ciudadanos SET Estado = 0 WHERE Id = @Id";
            using (var cmd = new SqlCommand(query, con))
            {
                cmd.Parameters.AddWithValue("@Id", id);
                con.Open();
                cmd.ExecuteNonQuery();
            }
        }
    }
}
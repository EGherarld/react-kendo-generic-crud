/**
 * @file Program.cs
 * @description Configuración principal y punto de entrada de la Web API.
 * @package GobiernoBackend
 */

var builder = WebApplication.CreateBuilder(args);

/**
 * =========================================================================
 * 1. CONFIGURACIÓN DE SERVICIOS (Dependency Injection Container)
 * Aquí le decimos a .NET qué herramientas o servicios vamos a utilizar.
 * =========================================================================
 */

builder.WebHost.UseUrls("http://localhost:5200");

/**
 * @description Agregamos soporte para Controladores. 
 * Sin esto, .NET ignorará nuestra carpeta "Controllers" y el CiudadanoController.
 */
builder.Services.AddControllers();

/**
 * @description Mantenemos OpenAPI para documentación (Swagger).
 */
builder.Services.AddOpenApi();

/**
 * @description Configuración de la política CORS (Cross-Origin Resource Sharing).
 * ¡ESTA ES LA CURA PARA EL ERROR DE AXIOS! 
 * Le da permiso explícito a tu app de React (que corre en el puerto 5173) 
 * para consumir esta API (que corre en el puerto 5000 o 5001).
 */
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirFrontendReact", policy =>
    {
        policy.AllowAnyOrigin()    // Permite peticiones de cualquier origen (localhost:5173, etc.)
              .AllowAnyHeader()    // Permite cualquier cabecera en la petición HTTP
              .AllowAnyMethod();   // Permite cualquier verbo HTTP (GET, POST, PUT, DELETE)
    });
});

var app = builder.Build();

/**
 * =========================================================================
 * 2. CONFIGURACIÓN DEL PIPELINE HTTP (Middleware)
 * El orden de estas líneas es VITAL. Si pones CORS abajo, no funcionará.
 * =========================================================================
 */

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

/**
 * @description Activamos la política CORS que creamos arriba.
 * IMPORTANTE: Debe ir ANTES de UseAuthorization y MapControllers.
 */
app.UseCors("PermitirFrontendReact");

app.UseAuthorization();

/**
 * @description Mapea las rutas de los controladores.
 * Esto hace que la ruta [Route("api/[controller]")] funcione en tu CiudadanoController.
 */
app.MapControllers();

/**
 * @description Arranca el servidor de .NET.
 */
app.Run();
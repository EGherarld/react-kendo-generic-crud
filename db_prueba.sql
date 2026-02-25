/**
 * Script de Creación de Base de Datos y Tabla
 *
 * @description Crea la estructura inicial para la prueba técnica.
 */
CREATE DATABASE PruebaGobierno;

GO
    USE PruebaGobierno;

GO
    CREATE TABLE Ciudadanos (
        Id INT IDENTITY(1, 1) PRIMARY KEY,
        NombreCompleto NVARCHAR(100) NOT NULL,
        Dui NVARCHAR(10) NOT NULL,
        FechaNacimiento DATETIME NOT NULL,
        Estado BIT DEFAULT 1
    );

GO
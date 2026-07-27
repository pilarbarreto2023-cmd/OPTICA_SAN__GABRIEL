-- Ejecutar en tu base de datos oftanmologia (phpMyAdmin → SQL)
USE oftanmologia;

ALTER TABLE paciente
ADD COLUMN apellidos VARCHAR(100) NOT NULL DEFAULT '' AFTER nombre,
ADD COLUMN tipoDocumento VARCHAR(5) NOT NULL DEFAULT 'CC' AFTER cedulaPaciente,
ADD COLUMN fechaNacimiento DATE NULL AFTER direccion,
ADD COLUMN genero VARCHAR(30) NULL AFTER fechaNacimiento,
ADD COLUMN ciudad VARCHAR(60) NULL AFTER genero;

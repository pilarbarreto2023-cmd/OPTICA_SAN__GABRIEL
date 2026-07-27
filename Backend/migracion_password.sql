-- Ejecutar en MySQL (Workbench, DBeaver o consola) sobre la base de datos oftanmologia
USE oftanmologia;

ALTER TABLE paciente
ADD COLUMN contrasena VARCHAR(255) NOT NULL DEFAULT '' AFTER correo;

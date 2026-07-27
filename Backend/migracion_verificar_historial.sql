-- Ejecutar en phpMyAdmin sobre oftanmologia
-- Este script agrega la columna solo si no existe (seguro para correr aunque ya exista)
USE oftanmologia;

ALTER TABLE historial
ADD COLUMN IF NOT EXISTS notasProfesional VARCHAR(150) NULL AFTER diagnostico;

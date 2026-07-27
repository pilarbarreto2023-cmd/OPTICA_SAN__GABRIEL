-- Ejecutar en phpMyAdmin sobre la base de datos oftanmologia
USE oftanmologia;

ALTER TABLE cita
ADD COLUMN idAdministrador INT NULL AFTER idProfesional,
ADD CONSTRAINT fk_cita_administrador
    FOREIGN KEY (idAdministrador) REFERENCES administrador(idAdministrador);

-- Estructura de tablas para Óptica San Gabriel
-- Ejecutar en la base de datos MySQL de Railway (o en tu MySQL local si aún no lo tienes)

CREATE TABLE IF NOT EXISTS paciente (
    IDPaciente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    cedulaPaciente VARCHAR(20) NOT NULL,
    telefono VARCHAR(20),
    correo VARCHAR(100) NOT NULL UNIQUE,
    direccion VARCHAR(150),
    contrasena VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS medico (
    idProfesional INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    especialidad VARCHAR(100),
    telefono VARCHAR(20),
    correo VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS administrador (
    idAdministrador INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    cedulaAdmin VARCHAR(20) NOT NULL,
    telefono VARCHAR(20),
    correo VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS cita (
    idCita INT AUTO_INCREMENT PRIMARY KEY,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    estado VARCHAR(30) DEFAULT 'pendiente',
    idPaciente INT NOT NULL,
    idProfesional INT NOT NULL,
    observaciones TEXT,
    FOREIGN KEY (idPaciente) REFERENCES paciente(IDPaciente),
    FOREIGN KEY (idProfesional) REFERENCES medico(idProfesional)
);

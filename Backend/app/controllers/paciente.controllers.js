import bcrypt from "bcrypt";
import { pool } from "../config/db/database.js";

const SALT_ROUNDS = 10;

export const insertarPaciente = async (req, res) => {
    console.log("ENTRO AL POST PACIENTE");

    try {
        const {
            nombre, apellidos, tipoDocumento, cedulaPaciente, telefono, correo,
            direccion, fechaNacimiento, genero, ciudad, contrasena
        } = req.body;

        if (!contrasena) {
            return res.status(400).json({ error: "La contraseña es obligatoria" });
        }

        const hash = await bcrypt.hash(contrasena, SALT_ROUNDS);

        const [result] = await pool.query(
            `INSERT INTO paciente
                (nombre, apellidos, tipoDocumento, cedulaPaciente, telefono, correo, direccion, fechaNacimiento, genero, ciudad, contrasena)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [nombre, apellidos, tipoDocumento, cedulaPaciente, telefono, correo, direccion, fechaNacimiento || null, genero, ciudad, hash]
        );

        res.json({
            mensaje: "Paciente insertado correctamente",
            id: result.insertId,
            nombre, apellidos, tipoDocumento, cedulaPaciente, telefono, correo, direccion, fechaNacimiento, genero, ciudad
        });

    } catch (error) {
        console.error(error);
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ error: "Ya existe un paciente con ese correo o documento" });
        }
        res.status(500).json({ error: error.message });
    }
};

export const loginPaciente = async (req, res) => {
    console.log("ENTRO AL POST LOGIN PACIENTE");

    try {
        const { tipoDocumento, cedulaPaciente, contrasena } = req.body || {};

        if (!tipoDocumento || !cedulaPaciente || !contrasena) {
            return res.status(400).json({ error: "Tipo de documento, número de documento y contraseña son obligatorios" });
        }

        const [rows] = await pool.query(
            "SELECT * FROM paciente WHERE tipoDocumento = ? AND cedulaPaciente = ?",
            [tipoDocumento, cedulaPaciente]
        );

        if (rows.length === 0) {
            return res.status(401).json({ error: "Documento o contraseña incorrectos" });
        }

        const paciente = rows[0];
        const coincide = await bcrypt.compare(contrasena, paciente.contrasena);

        if (!coincide) {
            return res.status(401).json({ error: "Documento o contraseña incorrectos" });
        }

        const { contrasena: _omit, ...pacienteSinPassword } = paciente;

        res.json({
            mensaje: "Inicio de sesión exitoso",
            paciente: pacienteSinPassword
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const consultarPaciente = async (req, res) => {
    console.log("ENTRO AL GET PACIENTE");

    try {
        const { id } = req.body || {};

        if (id) {
            const [result] = await pool.query(
                "SELECT * FROM paciente WHERE IDPaciente = ?",
                [id]
            );
            return res.json(result);
        }

        const [result] = await pool.query("SELECT * FROM paciente");
        res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const modificarPaciente = async (req, res) => {
    console.log("ENTRO AL PATCH PACIENTE");

    try {
        const { id, nombre, apellidos, cedulaPaciente, telefono, correo, direccion, genero, ciudad } = req.body;

        const [result] = await pool.query(
            `UPDATE paciente SET nombre = ?, apellidos = ?, cedulaPaciente = ?, telefono = ?, correo = ?, direccion = ?, genero = ?, ciudad = ?
             WHERE IDPaciente = ?`,
            [nombre, apellidos, cedulaPaciente, telefono, correo, direccion, genero, ciudad, id]
        );

        res.json({
            mensaje: "Paciente modificado correctamente",
            id, nombre, apellidos, cedulaPaciente, telefono, correo, direccion, genero, ciudad
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const eliminarPaciente = async (req, res) => {
    console.log("ENTRO AL DELETE PACIENTE");

    try {
        const { id } = req.body;

        const [result] = await pool.query(
            "DELETE FROM paciente WHERE IDPaciente = ?",
            [id]
        );

        res.json({
            mensaje: "Paciente eliminado correctamente",
            id
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

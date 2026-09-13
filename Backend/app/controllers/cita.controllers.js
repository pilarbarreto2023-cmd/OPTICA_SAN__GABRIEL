import { pool } from "../config/db/database.js";

export const insertarCita = async (req, res) => {
    console.log("ENTRO AL POST CITA");

    try {
        const { fecha, hora, estado, idPaciente, idProfesional, idAdministrador, observaciones } = req.body || {};

        const [result] = await pool.query(
            "INSERT INTO cita (fecha, hora, estado, idPaciente, idProfesional, idAdministrador, observaciones) VALUES (?, ?, ?, ?, ?, ?, ?)",
            [fecha, hora, estado, idPaciente, idProfesional, idAdministrador || null, observaciones]
        );

        res.json({
            mensaje: "Cita insertada correctamente",
            id: result.insertId,
            fecha,
            hora,
            estado,
            idPaciente,
            idProfesional,
            idAdministrador,
            observaciones
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const consultarCita = async (req, res) => {
    console.log("ENTRO AL GET CITA");

    const selectFormateado = `
        SELECT
            idCita, estado, idPaciente, idProfesional, idAdministrador, observaciones,
            DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha,
            TIME_FORMAT(hora, '%H:%i') AS hora
        FROM cita
    `;

    try {
        const { id } = req.body || {};

        if (id) {
            const [result] = await pool.query(
                selectFormateado + " WHERE idCita = ?",
                [id]
            );
            return res.json(result);
        }

        const [result] = await pool.query(selectFormateado);
        res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const modificarCita = async (req, res) => {
    console.log("ENTRO AL PATCH CITA");

    try {
        const { id, fecha, hora, estado, idPaciente, idProfesional, idAdministrador, observaciones } = req.body || {};

        const [result] = await pool.query(
            "UPDATE cita SET fecha = ?, hora = ?, estado = ?, idPaciente = ?, idProfesional = ?, idAdministrador = ?, observaciones = ? WHERE idCita = ?",
            [fecha, hora, estado, idPaciente, idProfesional, idAdministrador || null, observaciones, id]
        );

        res.json({
            mensaje: "Cita modificada correctamente",
            id,
            fecha,
            hora,
            estado,
            idPaciente,
            idProfesional,
            idAdministrador,
            observaciones
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

export const eliminarCita = async (req, res) => {
    console.log("ENTRO AL DELETE CITA");

    try {
        const { id } = req.body || {};

        const [result] = await pool.query(
            "DELETE FROM cita WHERE idCita = ?",
            [id]
        );

        res.json({
            mensaje: "Cita eliminada correctamente",
            id
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

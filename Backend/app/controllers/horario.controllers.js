import { pool } from "../config/db/database.js";

export const insertarHorario = async (req, res) => {
    console.log("ENTRO AL POST HORARIO");
    try {
        const { idProfesional, fecha, horaInicio, horaFin, disponible } = req.body || {};
        const [result] = await pool.query(
            "INSERT INTO horario (idProfesional, fecha, horaInicio, horaFin, disponible) VALUES (?, ?, ?, ?, ?)",
            [idProfesional, fecha, horaInicio, horaFin, disponible ?? 1]
        );
        res.json({ mensaje: "Horario registrado correctamente", id: result.insertId, idProfesional, fecha, horaInicio, horaFin, disponible });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const consultarHorario = async (req, res) => {
    console.log("ENTRO AL GET HORARIO");
    try {
        const { id, idProfesional } = req.body || {};
        if (id) {
            const [result] = await pool.query("SELECT * FROM horario WHERE idHorario = ?", [id]);
            return res.json(result);
        }
        if (idProfesional) {
            const [result] = await pool.query("SELECT * FROM horario WHERE idProfesional = ? AND disponible = 1", [idProfesional]);
            return res.json(result);
        }
        const [result] = await pool.query("SELECT * FROM horario");
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const modificarHorario = async (req, res) => {
    console.log("ENTRO AL PATCH HORARIO");
    try {
        const { id, fecha, horaInicio, horaFin, disponible } = req.body || {};
        await pool.query(
            "UPDATE horario SET fecha = ?, horaInicio = ?, horaFin = ?, disponible = ? WHERE idHorario = ?",
            [fecha, horaInicio, horaFin, disponible, id]
        );
        res.json({ mensaje: "Horario modificado correctamente", id, fecha, horaInicio, horaFin, disponible });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const eliminarHorario = async (req, res) => {
    console.log("ENTRO AL DELETE HORARIO");
    try {
        const { id } = req.body || {};
        await pool.query("DELETE FROM horario WHERE idHorario = ?", [id]);
        res.json({ mensaje: "Horario eliminado correctamente", id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

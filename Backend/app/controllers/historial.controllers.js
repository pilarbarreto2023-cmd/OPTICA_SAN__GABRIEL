import { pool } from "../config/db/database.js";

export const insertarHistorial = async (req, res) => {
    console.log("ENTRO AL POST HISTORIAL");
    try {
        const { idPaciente, idCita, fecha, diagnostico, notasProfesional } = req.body || {};
        const [result] = await pool.query(
            "INSERT INTO historial (idPaciente, idCita, fecha, diagnostico, notasProfesional) VALUES (?, ?, ?, ?, ?)",
            [idPaciente, idCita, fecha, diagnostico, notasProfesional]
        );
        res.json({ mensaje: "Historial registrado correctamente", id: result.insertId, idPaciente, idCita, fecha, diagnostico, notasProfesional });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const consultarHistorial = async (req, res) => {
    console.log("ENTRO AL GET HISTORIAL");
    try {
        const { id, idPaciente } = req.body || {};
        if (id) {
            const [result] = await pool.query("SELECT * FROM historial WHERE idHistorial = ?", [id]);
            return res.json(result);
        }
        if (idPaciente) {
            const [result] = await pool.query("SELECT * FROM historial WHERE idPaciente = ?", [idPaciente]);
            return res.json(result);
        }
        const [result] = await pool.query("SELECT * FROM historial");
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const modificarHistorial = async (req, res) => {
    console.log("ENTRO AL PATCH HISTORIAL");
    try {
        const { id, diagnostico, notasProfesional } = req.body || {};
        await pool.query(
            "UPDATE historial SET diagnostico = ?, notasProfesional = ? WHERE idHistorial = ?",
            [diagnostico, notasProfesional, id]
        );
        res.json({ mensaje: "Historial modificado correctamente", id, diagnostico, notasProfesional });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const eliminarHistorial = async (req, res) => {
    console.log("ENTRO AL DELETE HISTORIAL");
    try {
        const { id } = req.body || {};
        await pool.query("DELETE FROM historial WHERE idHistorial = ?", [id]);
        res.json({ mensaje: "Historial eliminado correctamente", id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

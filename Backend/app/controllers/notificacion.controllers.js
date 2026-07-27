import { pool } from "../config/db/database.js";

export const insertarNotificacion = async (req, res) => {
    console.log("ENTRO AL POST NOTIFICACION");
    try {
        const { idPaciente, idCita, tipo, mensaje } = req.body || {};
        const [result] = await pool.query(
            "INSERT INTO notificacion (idPaciente, idCita, tipo, mensaje) VALUES (?, ?, ?, ?)",
            [idPaciente, idCita, tipo, mensaje]
        );
        res.json({ mensaje2: "Notificación registrada correctamente", id: result.insertId, idPaciente, idCita, tipo, mensaje });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const consultarNotificacion = async (req, res) => {
    console.log("ENTRO AL GET NOTIFICACION");
    try {
        const { id, idPaciente } = req.body || {};
        if (id) {
            const [result] = await pool.query("SELECT * FROM notificacion WHERE idNotificacion = ?", [id]);
            return res.json(result);
        }
        if (idPaciente) {
            const [result] = await pool.query("SELECT * FROM notificacion WHERE idPaciente = ?", [idPaciente]);
            return res.json(result);
        }
        const [result] = await pool.query("SELECT * FROM notificacion");
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const modificarNotificacion = async (req, res) => {
    console.log("ENTRO AL PATCH NOTIFICACION");
    try {
        const { id, tipo, mensaje } = req.body || {};
        await pool.query(
            "UPDATE notificacion SET tipo = ?, mensaje = ? WHERE idNotificacion = ?",
            [tipo, mensaje, id]
        );
        res.json({ mensaje2: "Notificación modificada correctamente", id, tipo, mensaje });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

export const eliminarNotificacion = async (req, res) => {
    console.log("ENTRO AL DELETE NOTIFICACION");
    try {
        const { id } = req.body || {};
        await pool.query("DELETE FROM notificacion WHERE idNotificacion = ?", [id]);
        res.json({ mensaje: "Notificación eliminada correctamente", id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

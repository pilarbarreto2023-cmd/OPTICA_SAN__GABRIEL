import { Router } from "express";
import {
    consultarHorario,
    insertarHorario,
    modificarHorario,
    eliminarHorario
} from "../controllers/horario.controllers.js";

const route = Router();

route.get("/", consultarHorario);
route.post("/", insertarHorario);
route.patch("/", modificarHorario);
route.delete("/", eliminarHorario);

export default route;

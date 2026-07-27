import { Router } from "express";
import {
    consultarNotificacion,
    insertarNotificacion,
    modificarNotificacion,
    eliminarNotificacion
} from "../controllers/notificacion.controllers.js";

const route = Router();

route.get("/", consultarNotificacion);
route.post("/", insertarNotificacion);
route.patch("/", modificarNotificacion);
route.delete("/", eliminarNotificacion);

export default route;

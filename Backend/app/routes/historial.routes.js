import { Router } from "express";
import {
    consultarHistorial,
    insertarHistorial,
    modificarHistorial,
    eliminarHistorial
} from "../controllers/historial.controllers.js";

const route = Router();

route.get("/", consultarHistorial);
route.post("/", insertarHistorial);
route.patch("/", modificarHistorial);
route.delete("/", eliminarHistorial);

export default route;

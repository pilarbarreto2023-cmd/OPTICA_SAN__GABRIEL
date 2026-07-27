import { Router } from "express";
import paciente from "./paciente.routes.js";
import medico from "./medico.routes.js";
import administrador from "./administrador.routes.js";
import cita from "./cita.routes.js";
import historial from "./historial.routes.js";
import notificacion from "./notificacion.routes.js";
import horario from "./horario.routes.js";

const route = Router();

route.use("/paciente", paciente);
route.use("/medico", medico);
route.use("/administrador", administrador);
route.use("/cita", cita);
route.use("/historial", historial);
route.use("/notificacion", notificacion);
route.use("/horario", horario);

export default route;

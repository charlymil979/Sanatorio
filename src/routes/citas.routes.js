import { Router } from "express";
import {
  crearCita,
  getCitasPorFecha,
  getCitasPorPaciente
} from "../controllers/citas.controller.js";

const router = Router();

router.post("/", crearCita);
router.get("/fecha/:fecha", getCitasPorFecha);
router.get("/paciente/:dni", getCitasPorPaciente);

export default router;

import { Router } from "express";
import {
  getPacientes,
  getPaciente,
  crearPaciente,
  editarPaciente
} from "../controllers/pacientes.controller.js";

const router = Router();

router.get("/", getPacientes);
router.get("/:dni", getPaciente);
router.post("/", crearPaciente);
router.put("/:dni", editarPaciente);

export default router;

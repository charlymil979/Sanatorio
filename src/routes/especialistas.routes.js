import { Router } from "express";
import {
  getEspecialistas,
  getEspecialista,
  crearEspecialista,
  editarEspecialista
} from "../controllers/especialistas.controller.js";

const router = Router();

router.get("/", getEspecialistas);
router.get("/:legajo", getEspecialista);
router.post("/", crearEspecialista);
router.put("/:legajo", editarEspecialista);

export default router;

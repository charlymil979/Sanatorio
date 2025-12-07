import * as citasService from "../services/citas.service.js";
import { wrap } from "../utils/handler.js";

export const crearCita = wrap(async (req, res) => {
  await citasService.crear(req.body);
  res.status(201).json({ message: "Cita agregada" });
});

export const getCitasPorPaciente = wrap(async (req, res) => {
  res.json(await citasService.obtenerPorPaciente(req.params.dni));
});

export const getCitasPorFecha = wrap(async (req, res) => {
  res.json(await citasService.obtenerPorFecha(req.params.fecha));
});

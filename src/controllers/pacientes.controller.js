import * as pacientesService from "../services/pacientes.service.js";
import { wrap } from "../utils/handler.js";

export const getPacientes = wrap(async (req, res) => {
  res.json(await pacientesService.listar());
});

export const getPaciente = wrap(async (req, res) => {
  const data = await pacientesService.obtener(req.params.dni);
  if (!data) return res.status(404).json({ message: "Paciente no encontrado" });
  res.json(data);
});

export const crearPaciente = wrap(async (req, res) => {
  await pacientesService.crear(req.body);
  res.status(201).json({ message: "Paciente creado" });
});

export const editarPaciente = wrap(async (req, res) => {
  await pacientesService.editar(req.params.dni, req.body);
  res.json({ message: "Paciente actualizado" });
});

import * as especialistasService from "../services/especialistas.service.js";
import { wrap } from "../utils/handler.js";

export const getEspecialistas = wrap(async (req, res) => {
  res.json(await especialistasService.listar());
});

export const getEspecialista = wrap(async (req, res) => {
  const data = await especialistasService.obtener(req.params.legajo);
  if (!data) return res.status(404).json({ message: "Especialista no encontrado" });
  res.json(data);
});

export const crearEspecialista = wrap(async (req, res) => {
  await especialistasService.crear(req.body);
  res.status(201).json({ message: "Especialista creado" });
});

export const editarEspecialista = wrap(async (req, res) => {
  await especialistasService.editar(req.params.legajo, req.body);
  res.json({ message: "Especialista actualizado" });
});

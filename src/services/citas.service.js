import { db } from "../db/db.js";

export const crear = (data) => {
  const { paciente, especialista, fecha, hora } = data;

  return db.run(
    `INSERT INTO Citas (dia, hora, Paciente, Especialista)
     VALUES (?, ?, ?, ?)`,
    [fecha, hora, paciente, especialista]
  );
};

export const obtenerPorPaciente = (dni) => {
  return db.all(
    `SELECT * FROM Citas WHERE Paciente = ? ORDER BY dia, hora`,
    [dni]
  );
};

export const obtenerPorFecha = (fecha) => {
  return db.all(
    `SELECT * FROM Citas WHERE dia = ? ORDER BY hora`,
    [fecha]
  );
};

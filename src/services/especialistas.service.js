import { db } from "../db/db.js";

export const listar = () => {
  return db.all("SELECT * FROM Especialidades ORDER BY Especialidad, Nombre");
};

export const obtener = (legajo) => {
  return db.get("SELECT * FROM Especialidades WHERE Legajo=?", [legajo]);
};

export const crear = (data) => {
  const { legajo, nombre, especialidad } = data;
  return db.run(
    "INSERT INTO Especialidades (Legajo, Nombre, Especialidad) VALUES (?, ?, ?)",
    [legajo, nombre, especialidad]
  );
};

export const editar = (legajo, data) => {
  const { nombre, especialidad } = data;
  return db.run(
    "UPDATE Especialidades SET Nombre=?, Especialidad=? WHERE Legajo=?",
    [nombre, especialidad, legajo]
  );
};

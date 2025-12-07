// src/services/pacientes.service.js
import { db } from "../db/db.js";

export const listar = () => {
  return db.all("SELECT * FROM Pacientes ORDER BY Nombre");
};

export const obtener = (dni) => {
  return db.get("SELECT * FROM Pacientes WHERE DNI = ?", [dni]);
};

export const crear = (paciente) => {
  const { dni, nombre, telefono, email, nacimiento, sexo, direccion } = paciente;

  return db.run(
    `INSERT INTO Pacientes (DNI, Nombre, Telefono, email, Nacimiento, Sexo, Direccion) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [dni, nombre, telefono, email, nacimiento, sexo, direccion]
  );
};

export const editar = (dni, datos) => {
  const { nombre, telefono, email, nacimiento, sexo, direccion } = datos;

  return db.run(
    `UPDATE Pacientes SET 
      Nombre=?, Telefono=?, email=?, Nacimiento=?, Sexo=?, Direccion=?
      WHERE DNI=?`,
    [nombre, telefono, email, nacimiento, sexo, direccion, dni]
  );
};

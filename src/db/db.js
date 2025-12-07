// src/db/db.js
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Base de datos dentro de /db
export const db = await open({
  filename: path.join(__dirname, "sanatorio.db"),
  driver: sqlite3.Database,
});

// TABLAS
await db.exec(`
  CREATE TABLE IF NOT EXISTS Pacientes(
    DNI INTEGER PRIMARY KEY UNIQUE NOT NULL,
    Nombre TEXT NOT NULL,
    Telefono TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE,
    Nacimiento DATE NOT NULL,
    Sexo TEXT NOT NULL,
    Direccion TEXT NOT NULL
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS Especialidades(
    Legajo INTEGER PRIMARY KEY NOT NULL UNIQUE,
    Nombre TEXT NOT NULL,
    Especialidad TEXT NOT NULL
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS Citas(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dia DATE NOT NULL,
    hora TIME NOT NULL,
    Paciente INTEGER,
    Especialista INTEGER NOT NULL,
    FOREIGN KEY(Paciente) REFERENCES Pacientes(DNI),
    FOREIGN KEY(Especialista) REFERENCES Especialidades(Legajo)
  );
`);

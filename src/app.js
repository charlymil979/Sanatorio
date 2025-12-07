import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import pacientesRoutes from "./routes/pacientes.routes.js";
import especialistasRoutes from "./routes/especialistas.routes.js";
import citasRoutes from "./routes/citas.routes.js";
import { errorHandler } from "./utils/handler.js";
import open from "open";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Rutas API
app.use("/api/pacientes", pacientesRoutes);
app.use("/api/especialistas", especialistasRoutes);
app.use("/api/citas", citasRoutes);

// Frontend
app.use(express.static(path.join(__dirname, "../public")));

app.use(errorHandler);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
  open(`http://localhost:${PORT}`);
});

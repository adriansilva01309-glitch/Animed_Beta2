import express from "express";
import cors from "cors";
import router from "./src/routes/index.js";
import db from "./src/models/index.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", router);

try {
  await db.sequelize.authenticate();
  console.log("Conexão bem-sucedida ao MySQL!");
} catch (err) {
  console.error("Erro ao conectar ao banco:", err);
}

const PORT = 3333;
app.listen(PORT, () => console.log("Servidor rodando na porta " + PORT));

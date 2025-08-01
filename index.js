import express from "express";
import dotenv from "dotenv";
import "./src/config/database.js"; // Conexão com o banco de dados

// Rotas
import routeEndereco from "./src/modules/endereco/routes/endereco.route.js";
import routeUsuario from "./src/modules/usuario/routes/usuario.route.js";
import routePerfil from "./src/modules/perfil/routes/perfil.route.js";

dotenv.config();

const app = express();
const port = process.env.PORTA || 3000;

// Middleware para JSON
app.use(express.json());

// Prefixo das rotas da API
app.use("/api", routeEndereco);
app.use("/api", routeUsuario);
app.use("/api", routePerfil);

// Iniciar servidor
app.listen(port, () => {
  try {
    console.log(`✅ Servidor rodando na porta ${port}`);
  } catch (error) {
    console.error("❌ Erro ao iniciar o servidor:", error.message);
  }
});

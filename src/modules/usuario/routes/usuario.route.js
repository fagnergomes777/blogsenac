import express from "express";
import UsuarioController from "../controllers/usuario.controller.js";

const router = express.Router();

// Listar todos os usuários
router.get("/usuarios", UsuarioController.listarTodos);

// Listar usuário por ID
router.get("/usuarios/:id", UsuarioController.listarPorId);

// Cadastrar um novo usuário
router.post("/usuario/cadastrar", UsuarioController.cadastrar);

// Atualizar um usuário por ID
router.patch("/usuario/atualizar/:id", UsuarioController.atualizar);

// Deletar um usuário por ID
router.delete("/usuario/deletar/:id", UsuarioController.deletarPorId);

// Deletar todos os usuários
router.delete("/usuarios", UsuarioController.deletarTodos);

// Obter total de usuários cadastrados
router.get("/usuario/total", UsuarioController.totalUsuarios);

export default router;




import express from "express";
import PerfilController from "../controllers/perfil.controller.js";

const router = express.Router();

// Criar perfil
router.post("/perfil", PerfilController.criar);

// Listar todos os perfis
router.get("/perfis", PerfilController.listarTodos);

// Listar perfil por ID
router.get("/perfil/:id", PerfilController.listarPorId);

// Atualizar perfil por ID
router.patch("/perfil/:id", PerfilController.atualizar);

// Deletar perfil por ID
router.delete("/perfil/:id", PerfilController.deletarPorId);

export default router;

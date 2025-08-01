import express from "express";
import EnderecoController from "../controllers/endereco.controller.js";

const router = express.Router();

// Criar endereço
router.post("/endereco", EnderecoController.criar);

// Listar todos os endereços
router.get("/enderecos", EnderecoController.listarTodos);

// Listar endereço por ID
router.get("/endereco/:id", EnderecoController.listarPorId);

// Atualizar endereço por ID
router.patch("/endereco/:id", EnderecoController.atualizar);

// Deletar endereço por ID
router.delete("/endereco/:id", EnderecoController.deletarPorId);

export default router;

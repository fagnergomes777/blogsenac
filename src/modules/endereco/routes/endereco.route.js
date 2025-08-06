import express from "express";
import EnderecoController from "../controllers/endereco.controller.js";

const router = express.Router();

// Cadastrar endereço
router.post("/endereco", EnderecoController.cadastrar);

// Listar todos os endereços
router.get("/enderecos", EnderecoController.listarTodos);

// Listar endereço por ID
router.get("/endereco/:id", EnderecoController.listarPorId);

// Atualizar endereço por ID
router.patch("/endereco/:id", EnderecoController.atualizar);

// Deletar endereço por ID
router.delete("/endereco/:id", EnderecoController.deletarPorId);

// Total de endereços
router.get('/endereco/total', EnderecoController.totalEnderecos)

// Deletar todos os endereços
router.delete('/endereco', EnderecoController.deletarTodos)

export default router;

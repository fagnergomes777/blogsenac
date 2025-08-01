import bcrypt from "bcryptjs";
import UsuarioModel from "../models/usuario.model.js";

class UsuarioController {
  // Cadastrar usuário
  static async cadastrar(req, res) {
    try {
      const { nome, email, senha, foto_perfil } = req.body;

      if (!nome || !email || !senha) {
        return res.status(400).json({
          mensagem: "Nome, email e senha são obrigatórios!"
        });
      }
      const salt = await bcrypt.genSaltSync(10);
      const hash = await bcrypt.hash(senha, salt);
      const novoUsuario = await UsuarioModel.create({
        nome,
        email,
        senha:hash,
        foto_perfil
      });

      res.status(201).json({
        mensagem: "Usuário cadastrado com sucesso!",
        usuario: {
          id: novoUsuario.id,
          nome: novoUsuario.nome,
          email: novoUsuario.email,
          foto_perfil: novoUsuario.foto_perfil,
          criado_em: novoUsuario.criado_em
        }
      });
    } catch (error) {
      res.status(500).json({
        mensagem: "Erro interno ao cadastrar usuário.",
        erro: error.message
      });
    }
  }

  // Listar todos os usuários
  static async listarTodos(req, res) {
    try {
      const usuarios = await UsuarioModel.findAll({
        attributes: ["id", "nome", "email", "foto_perfil", "criado_em", "atualizado_em"]
      });

      if (usuarios.length === 0) {
        return res.status(200).json({ mensagem: "Nenhum usuário encontrado." });
      }

      res.status(200).json(usuarios);
    } catch (error) {
      res.status(500).json({
        mensagem: "Erro ao buscar usuários.",
        erro: error.message
      });
    }
  }

  // Listar usuário por ID
  static async listarPorId(req, res) {
    try {
      const { id } = req.params;

      const usuario = await UsuarioModel.findByPk(id, {
        attributes: ["id", "nome", "email", "foto_perfil", "criado_em", "atualizado_em"]
      });

      if (!usuario) {
        return res.status(404).json({ mensagem: "Usuário não encontrado." });
      }

      res.status(200).json(usuario);
    } catch (error) {
      res.status(500).json({
        mensagem: "Erro ao buscar o usuário.",
        erro: error.message
      });
    }
  }

  // Atualizar usuário
  static async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { nome, email, senha, foto_perfil } = req.body;

      const [atualizados] = await UsuarioModel.update(
        { nome, email, senha, foto_perfil },
        { where: { id } }
      );

      if (atualizados === 0) {
        return res.status(404).json({ mensagem: "Usuário não encontrado para atualizar." });
      }

      res.status(200).json({ mensagem: "Usuário atualizado com sucesso!" });
    } catch (error) {
      res.status(500).json({
        mensagem: "Erro ao atualizar usuário.",
        erro: error.message
      });
    }
  }

  // Deletar por ID
  static async deletarPorId(req, res) {
    try {
      const { id } = req.params;

      const deletado = await UsuarioModel.destroy({ where: { id } });

      if (deletado === 0) {
        return res.status(404).json({ mensagem: "Usuário não encontrado para exclusão." });
      }

      res.status(200).json({ mensagem: "Usuário excluído com sucesso!" });
    } catch (error) {
      res.status(500).json({
        mensagem: "Erro ao excluir usuário.",
        erro: error.message
      });
    }
  }

  // Deletar todos os usuários
  static async deletarTodos(req, res) {
    try {
      await UsuarioModel.destroy({ truncate: true });

      res.status(200).json({ mensagem: "Todos os usuários foram excluídos." });
    } catch (error) {
      res.status(500).json({
        mensagem: "Erro ao excluir todos os usuários.",
        erro: error.message
      });
    }
  }

  // Total de usuários
  static async totalUsuarios(req, res) {
    try {
      const total = await UsuarioModel.count();
      res.status(200).json({ total });
    } catch (error) {
      res.status(500).json({
        mensagem: "Erro ao contar usuários.",
        erro: error.message
      });
    }
  }
}

export default UsuarioController;

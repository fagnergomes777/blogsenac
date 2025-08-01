import PerfilModel from "../models/perfil.model.js";

class PerfilController {
  // Criar perfil
  static async criar(req, res) {
    try {
      const { user_id, bio, site_pessoal, data_nascimento } = req.body;

      if (!user_id) {
        return res.status(400).json({ mensagem: "user_id é obrigatório." });
      }

      // Verifica se já existe perfil para esse usuário
      const perfilExistente = await PerfilModel.findOne({ where: { user_id } });
      if (perfilExistente) {
        return res.status(409).json({ mensagem: "Perfil já existe para este usuário." });
      }

      const perfil = await PerfilModel.create({ user_id, bio, site_pessoal, data_nascimento });

      res.status(201).json({
        mensagem: "Perfil criado com sucesso.",
        perfil,
      });
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao criar perfil.", erro: error.message });
    }
  }

  // Buscar perfil por ID
  static async listarPorId(req, res) {
    try {
      const { id } = req.params;

      const perfil = await PerfilModel.findByPk(id);

      if (!perfil) {
        return res.status(404).json({ mensagem: "Perfil não encontrado." });
      }

      res.status(200).json(perfil);
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao buscar perfil.", erro: error.message });
    }
  }

  // Atualizar perfil
  static async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { bio, site_pessoal, data_nascimento } = req.body;

      const [atualizados] = await PerfilModel.update(
        { bio, site_pessoal, data_nascimento },
        { where: { id } }
      );

      if (atualizados === 0) {
        return res.status(404).json({ mensagem: "Perfil não encontrado para atualização." });
      }

      res.status(200).json({ mensagem: "Perfil atualizado com sucesso!" });
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao atualizar perfil.", erro: error.message });
    }
  }

  // Deletar perfil por ID
  static async deletarPorId(req, res) {
    try {
      const { id } = req.params;

      const deletado = await PerfilModel.destroy({ where: { id } });

      if (deletado === 0) {
        return res.status(404).json({ mensagem: "Perfil não encontrado para exclusão." });
      }

      res.status(200).json({ mensagem: "Perfil excluído com sucesso!" });
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao excluir perfil.", erro: error.message });
    }
  }

  // Listar todos os perfis
  static async listarTodos(req, res) {
    try {
      const perfis = await PerfilModel.findAll();

      if (perfis.length === 0) {
        return res.status(200).json({ mensagem: "Nenhum perfil encontrado." });
      }

      res.status(200).json(perfis);
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao buscar perfis.", erro: error.message });
    }
  }
}

export default PerfilController;

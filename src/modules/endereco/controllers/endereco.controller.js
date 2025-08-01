import axios from "axios";
import UsuarioModel from "../models/endereco.model.js";
import EnderecoModel from "../models/endereco.model.js";

class EnderecoController {
  // Criar endereço
  static async criar(req, res) {
    try {
      const { user_id, rua, numero, bairro, cidade, estado, cep } = req.body;

      if (!user_id || !rua || !numero || !bairro || !cidade || !estado || !cep) {
        return res.status(400).json({ mensagem: "Todos os campos obrigatórios devem ser preenchidos." });
      }

      const endereco = await EnderecoModel.create({
        user_id, rua, numero, bairro, cidade, estado, cep,
      });

      const resposta = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)

      res.status(201).json({
        mensagem: "Endereço criado com sucesso.",
        endereco,
      });
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao criar endereço.", erro: error.message });
    }
  }

  // Listar todos os endereços
  static async listarTodos(req, res) {
    try {
      const enderecos = await EnderecoModel.findAll();

      if (enderecos.length === 0) {
        return res.status(200).json({ mensagem: "Nenhum endereço encontrado." });
      }

      res.status(200).json(enderecos);
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao buscar endereços.", erro: error.message });
    }
  }

  // Listar endereço por ID
  static async listarPorId(req, res) {
    try {
      const { id } = req.params;

      const endereco = await EnderecoModel.findByPk(id);

      if (!endereco) {
        return res.status(404).json({ mensagem: "Endereço não encontrado." });
      }

      res.status(200).json(endereco);
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao buscar endereço.", erro: error.message });
    }
  }

  // Atualizar endereço
  static async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { rua, numero, bairro, cidade, estado, cep } = req.body;

      const [atualizados] = await EnderecoModel.update(
        { rua, numero, bairro, cidade, estado, cep },
        { where: { id } }
      );

      if (atualizados === 0) {
        return res.status(404).json({ mensagem: "Endereço não encontrado para atualização." });
      }

      res.status(200).json({ mensagem: "Endereço atualizado com sucesso!" });
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao atualizar endereço.", erro: error.message });
    }
  }

  // Deletar endereço por ID
  static async deletarPorId(req, res) {
    try {
      const { id } = req.params;

      const deletado = await EnderecoModel.destroy({ where: { id } });

      if (deletado === 0) {
        return res.status(404).json({ mensagem: "Endereço não encontrado para exclusão." });
      }

      res.status(200).json({ mensagem: "Endereço excluído com sucesso!" });
    } catch (error) {
      res.status(500).json({ mensagem: "Erro ao excluir endereço.", erro: error.message });
    }
  }
}

export default EnderecoController;

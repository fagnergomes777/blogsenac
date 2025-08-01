import { DataTypes } from "sequelize";
import sequelize from "../../../config/database.js";
import UsuarioModel from "../../usuario/models/usuario.model.js";

const EnderecoModel = sequelize.define(
  "Endereco",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: UsuarioModel,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    rua: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Rua é obrigatória." },
        len: { args: [1, 150], msg: "Rua deve ter no máximo 150 caracteres." },
      },
    },
    numero: {
      type: DataTypes.STRING(10),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Número é obrigatório." },
        len: { args: [1, 10], msg: "Número deve ter no máximo 10 caracteres." },
      },
    },
    bairro: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Bairro é obrigatório." },
        len: { args: [1, 100], msg: "Bairro deve ter no máximo 100 caracteres." },
      },
    },
    cidade: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Cidade é obrigatória." },
        len: { args: [1, 100], msg: "Cidade deve ter no máximo 100 caracteres." },
      },
    },
    estado: {
      type: DataTypes.STRING(2),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Estado é obrigatório." },
        len: { args: [2, 2], msg: "Estado deve ter exatamente 2 caracteres." },
      },
    },
    cep: {
      type: DataTypes.STRING(9),
      allowNull: false,
      validate: {
        notEmpty: { msg: "CEP é obrigatório." },
        is: {
          args: /^\d{5}-\d{3}$/,
          msg: "CEP deve estar no formato 00000-000.",
        },
      },
    },
    criado_em: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    atualizado_em: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "endereco",
    timestamps: true,
    createdAt: "criado_em",
    updatedAt: "atualizado_em",
  }
);

// Relacionamento 1:N (Usuario -> Enderecos)
UsuarioModel.hasMany(EnderecoModel, { foreignKey: "user_id" });
EnderecoModel.belongsTo(UsuarioModel, { foreignKey: "user_id" });

export default EnderecoModel;

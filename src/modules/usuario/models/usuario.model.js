// src/modules/usuario/models/usuario.model.js
import { DataTypes } from "sequelize";
import sequelize from "../../../config/database.js";


const UsuarioModel = sequelize.define(
  "Usuario",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [2, 100],
          msg: "O nome deve ter entre 2 e 100 caracteres.",
        },
        notEmpty: {
          msg: "O nome é obrigatório.",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: "Este e-mail já está cadastrado.",
      },
      validate: {
        isEmail: {
          msg: "Formato de e-mail inválido.",
        },
        notEmpty: {
          msg: "O e-mail é obrigatório.",
        },
      },
    },
    senha: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [8, 100],
          msg: "A senha deve ter no mínimo 8 caracteres.",
        },
        notEmpty: {
          msg: "A senha é obrigatória.",
        },
      },
    },
    foto_perfil: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: {
          msg: "A foto de perfil deve ser uma URL válida.",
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
    tableName: "usuario",
    timestamps: true,
    createdAt: "criado_em",
    updatedAt: "atualizado_em",
  }
);

export default UsuarioModel;

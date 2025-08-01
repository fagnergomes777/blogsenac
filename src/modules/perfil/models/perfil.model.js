import { DataTypes } from "sequelize";
import sequelize from "../../../config/database.js";
import UsuarioModel from "../../usuario/models/usuario.model.js";

const PerfilModel = sequelize.define(
  "Perfil",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: UsuarioModel,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: {
          args: [0, 500],
          msg: "A bio deve ter no máximo 500 caracteres.",
        },
      },
    },
    site_pessoal: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: {
          msg: "O site pessoal deve ser uma URL válida.",
        },
      },
    },
    data_nascimento: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      validate: {
        isBefore: {
          args: new Date().toISOString().split("T")[0],
          msg: "A data de nascimento deve ser menor que a data atual.",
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
    tableName: "perfil",
    timestamps: true,
    createdAt: "criado_em",
    updatedAt: "atualizado_em",
  }
);

// Relacionamento 1:1
UsuarioModel.hasOne(PerfilModel, { foreignKey: "user_id" });
PerfilModel.belongsTo(UsuarioModel, { foreignKey: "user_id" });

export default PerfilModel;

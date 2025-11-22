export default (sequelize, DataTypes) => {
  const Veterinario = sequelize.define(
    "Veterinario",
    {
      nome: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      telefone: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      especialidade: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      crmv: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      endereco: {
        type: DataTypes.STRING,
        allowNull: true,
      }
    },
    {
      tableName: "veterinarios",
      timestamps: false,
    }
  );

  return Veterinario;
};

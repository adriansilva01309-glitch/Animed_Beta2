import { Model, DataTypes } from "sequelize";

class Servico extends Model {
  static init(sequelize) {
    return super.init(
      {
        nome: DataTypes.STRING,
        preco: DataTypes.FLOAT,
        descricao: DataTypes.STRING,
        veterinarioId: DataTypes.INTEGER,
      },
      {
        sequelize,
        modelName: "Servico",
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.Veterinario, { foreignKey: "veterinarioId" });

    this.hasMany(models.Consulta, { foreignKey: "servicoId" });
  }
}

export default Servico;

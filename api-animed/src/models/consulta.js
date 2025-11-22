import { Model, DataTypes } from "sequelize";

class Consulta extends Model {
  static init(sequelize) {
    return super.init(
      {
        dataHora: DataTypes.DATE,
        status: DataTypes.STRING,
        observacoes: DataTypes.STRING,

        // Remover, pois não usa
        // petId: DataTypes.INTEGER,

        userId: DataTypes.INTEGER,
        veterinarioId: DataTypes.INTEGER,
        servicoId: DataTypes.INTEGER,
      },
      {
        sequelize,
        modelName: "Consulta",
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.User, { foreignKey: "userId" });
    this.belongsTo(models.Veterinario, { foreignKey: "veterinarioId" });
    this.belongsTo(models.Servico, { foreignKey: "servicoId" });

    // Remover — NÃO existe Pet
    // this.belongsTo(models.Pet, { foreignKey: "petId" });
  }
}

export default Consulta;

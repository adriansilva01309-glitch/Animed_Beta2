import { Model, DataTypes } from "sequelize";

class User extends Model {
  static init(sequelize) {
    return super.init(
      {
        nome: DataTypes.STRING,
        email: DataTypes.STRING,
        telefone: DataTypes.STRING,
      },
      {
        sequelize,
        modelName: "User",
      }
    );
  }

  static associate(models) {
    this.hasMany(models.Consulta, { foreignKey: "userId" });
  }
}

export default User;

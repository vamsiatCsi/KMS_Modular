const {Model, DataTypes} = require("sequelize");
class Role extends Model {}

Role.init({
    roleName: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true
    },
    cabinetId: {
        type: DataTypes.NUMBER,
        allowNull: true
    },
}, {
    sequelize,
    modelName: 'role',
    paranoid: false,
  //  timestamps: false
})

module.exports = Role;


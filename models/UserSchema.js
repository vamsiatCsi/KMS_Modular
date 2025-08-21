const {Model, DataTypes} = require("sequelize");
//const sequelize = require("../config/database");
const Role = require('./RoleSchema');

class User extends Model {}

User.init({
    name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: true
    },
    mobileNumber: {
        type: DataTypes.STRING,
        allowNull: true
    },
    validityFrom: {
        type: DataTypes.DATE,
        allowNull: true
    },
    validityTo: {
        type: DataTypes.DATE,
        allowNull: true
    },
    pinCode: {
        type: DataTypes.STRING,
        allowNull: false
    },
    roleId: {
        type: DataTypes.INTEGER,
        model: 'roles', 
        referencesKey: 'id',
        allowNull: false 
    },
//   roleName: {
//     type: DataTypes.INTEGER,
//     model: 'roles', 
//     referencesKey: 'roleName',
//     allowNull: false 
// },
    lastLoginDate: {
        type: DataTypes.DATE,
        allowNull: true
    },
    isActive: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cabinetId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    isActiveInt: {
        type: DataTypes.SMALLINT,
        allowNull: true
    },
    cardNo: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
        sequelize,
        modelName: 'user',
        paranoid: false,
    //  timestamps: false
})

Role.hasMany(User); 
module.exports = User;


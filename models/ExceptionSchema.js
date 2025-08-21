const {Model, DataTypes} = require("sequelize");
//const sequelize = require("../config/database");
const Role = require('./RoleSchema');
const Event = require('./EventSchema');

class Exception extends Model {}

Exception.init({
    exceptionName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    level: {
        type: DataTypes.STRING,
        allowNull: true
    },
    escalation: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    eventId: {
        type: DataTypes.INTEGER,
        model: 'events', 
        referencesKey: 'id',
        allowNull: false 
  },
//   eventName: {
//     type: DataTypes.INTEGER,
//     model: 'events', 
//     referencesKey: 'eventName',
//     allowNull: false 
// },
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
// }
}, 
{
    sequelize,
    modelName: 'exception',
    paranoid: false,
  //  timestamps: false
})

Role.hasMany(Exception); 
Event.hasMany(Exception); 
module.exports = Exception;


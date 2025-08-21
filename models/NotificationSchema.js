const {Model, DataTypes} = require("sequelize");
class Notification extends Model {}

Notification.init({
    emails: {
        type: DataTypes.STRING,
        allowNull: false
    },
    eventIds: {
        type: DataTypes.STRING,
        allowNull: false
    },
    eventNames: {
        type: DataTypes.STRING,
        allowNull: false
    },
}, {
    sequelize,
    modelName: 'notification',
    paranoid: false,
  //  timestamps: false
})

module.exports = Notification;


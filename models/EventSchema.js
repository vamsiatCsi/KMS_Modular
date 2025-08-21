const {Model, DataTypes} = require("sequelize");
class Event extends Model {}

Event.init({
    eventName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    sequelize,
    modelName: 'event',
    paranoid: false,
  //  timestamps: false
})

module.exports = Event;


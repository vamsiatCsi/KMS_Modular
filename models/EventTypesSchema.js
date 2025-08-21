const {Model, DataTypes} = require("sequelize");

class EventTypes extends Model {}

EventTypes.init({
    eventId: {
        type: DataTypes.NUMBER,
        allowNull: false,
        //unique: true
    },
    eventDescription: {
        type: DataTypes.STRING,
        allowNull: true
    },
    eventMessage: {
        type: DataTypes.STRING,
        allowNull: true
    },
    eventType: {
        type: DataTypes.SMALLINT,
        allowNull: true
    }
}, {
    sequelize,
    modelName: 'event_type',
    paranoid: false,
  //  timestamps: false
})

module.exports = EventTypes;
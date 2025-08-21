const {Model, DataTypes} = require("sequelize");

class EmergencyDoor extends Model {}

EmergencyDoor.init({
    
    emergency_status: {
        type: DataTypes.SMALLINT,
        allowNull: true,
        //unique: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        //unique: true
    }
}, {
    sequelize,
    modelName: 'emergency_door',
    paranoid: false,
  //  timestamps: false
})

module.exports = EmergencyDoor;
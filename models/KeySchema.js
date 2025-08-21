const {Model, DataTypes} = require("sequelize");
class Key extends Model {}

Key.init({
    keyName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    color: {
        type: DataTypes.STRING,
        allowNull: false
    },
    keyAtDoor: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    keyStrip: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    keyPosition: {
        type: DataTypes.NUMBER,
        allowNull: false,
     //   unique: true
    },
    keyLocation: {
        type: DataTypes.STRING,
        allowNull: false
    },
    keyStatus: {
        type: DataTypes.SMALLINT,
        allowNull: true
    },
    keyTakenBy: {
        type: DataTypes.STRING,
        allowNull: true
    },
    keyTakenByUser: {
	type: DataTypes.STRING,
        allowNull: true
    },
    current_pos_door_id: {
        type: DataTypes.NUMBER,
        allowNull: true
    },
    current_pos_strip_id: {
        type: DataTypes.NUMBER,
        allowNull: true
    },
    current_pos_slot_no: {
        type: DataTypes.NUMBER,
        allowNull: true
    },
    keyTakenAtTime: {
        type: DataTypes.DATE,
        allowNull: true
    },
    cabinetId: {
        type: DataTypes.NUMBER,
        allowNull: true
    },
    peg_id: {
        type: DataTypes.NUMBER,
        allowNull: true
    }
}, {
    sequelize,
    modelName: 'key',
    paranoid: false,
  //  timestamps: false
})

module.exports = Key;


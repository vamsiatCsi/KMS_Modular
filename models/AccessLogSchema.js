const {Model, DataTypes} = require("sequelize");

class AccessLog extends Model {}

AccessLog.init({
    signInTime: {
        type: DataTypes.DATE,
        allowNull: true,
        //unique: true
    },
    signInMode: {
        type: DataTypes.SMALLINT,
        allowNull: true,
        //unique: true
    },
    signInFailed: {
        type: DataTypes.SMALLINT,
        allowNull: true,
        //unique: true
    },
    signInSucceed: {
        type: DataTypes.SMALLINT,
        allowNull: true,
        //unique: true
    },
    signInUserId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        //unique: true
    },
    activityCodeEntryTime: {
        type: DataTypes.DATE,
        allowNull: true,
        //unique: true
    },
    activityCode: {
        type: DataTypes.INTEGER,
        allowNull: true,
        //unique: true
    },
    doorOpenTime: {
        type: DataTypes.DATE,
        allowNull: true,
        //unique: true
    },
    keysAllowed: {
        type: DataTypes.STRING,
        allowNull: true,
        //unique: true
    },
    keysTaken: {
        type: DataTypes.STRING,
        allowNull: true,
        //unique: true
    },
    keysReturned: {
        type: DataTypes.STRING,
        allowNull: true,
        //unique: true
    },
    doorCloseTime: {
        type: DataTypes.DATE,
        allowNull: true,
        //unique: true
    },
    event_type_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        //unique: true
    }
}, {
    sequelize,
    modelName: 'access_log',
    paranoid: false,
  //  timestamps: false
})

module.exports = AccessLog;
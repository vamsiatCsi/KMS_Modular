const {Model, DataTypes} = require("sequelize");
//const sequelize = require("../config/database");
//const ActivityMapping = require('./ActivityMappingSchema');

class Activity extends Model {}

Activity.init({
    activityName: {
        type: DataTypes.STRING,
        allowNull: false,
        //unique: true
    },
    activityCode: {
        type: DataTypes.STRING,
        allowNull: false,
        //unique: true
    },
    timeLimit: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    frequency: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    
    timeSlotFrom: {
        type: DataTypes.TIME,
        allowNull: false
    },
    timeSlotTo: {
        type: DataTypes.TIME,
        allowNull: false
    },
    weekDays: {
        type: DataTypes.STRING,
        allowNull: false
    },
    
    keys: {
        type: DataTypes.STRING,
        allowNull: false
    },
    keyNames: {
        type: DataTypes.STRING,
        allowNull: false
    },
    users: {
        type: DataTypes.STRING,
        allowNull: false
    },
    userNames: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, 
{
    sequelize,
    modelName: 'activity',
    paranoid: false,
  //  timestamps: false
})

//ActivityMapping.hasMany(Activity); 
module.exports = Activity;


const {Model, DataTypes} = require("sequelize");
const User = require('./UserSchema');
const Key = require('./KeySchema');
const Activity = require('./ActivitySchema');
const Event = require('./EventSchema');
class EventLogs extends Model {}

EventLogs.init({
    access_log_id: {
        type: DataTypes.INTEGER,
        allowNull: true
        //,unique: true
    },
userId: {
    type: DataTypes.INTEGER,
    model: 'users', 
    referencesKey: 'id',
    allowNull: true
},
keyId: {
    type: DataTypes.INTEGER,
    model: 'keys', 
    referencesKey: 'id',
    allowNull: true
},
activityId: {
    type: DataTypes.INTEGER,
    model: 'activities', 
    referencesKey: 'id',
    allowNull: true
},
eventId: {
    type: DataTypes.INTEGER,
    model: 'events', 
    referencesKey: 'id',
    allowNull: true
},
/* loginType: {
    type: DataTypes.STRING,
    allowNull: false
},

acknowledgeBy: {
    type: DataTypes.INTEGER,
    allowNull: true
}, */
/* acknowledgeAt: {
    type: DataTypes.DATE,
    allowNull: true
},
event_type: {
    type: DataTypes.SMALLINT,
    allowNull: true
},
ack: {
    type: DataTypes.SMALLINT,
    allowNull: true
}, */
timeStamp: {
    type: DataTypes.DATE,
    allowNull: true
},
event_type: {
    type: DataTypes.SMALLINT,
    allowNull: true
},
loginType: {
    type: DataTypes.TEXT,
    allowNull: true
},
acknowledgeStatus: {
    type: DataTypes.SMALLINT,
    allowNull: true
},
acknowledgeAt: {
    type: DataTypes.DATE,
    allowNull: true
}
}  , {
    sequelize,
    modelName: 'eventlog',
    paranoid: false,
  //  timestamps: false
})

Activity.hasMany(EventLogs); 
Key.hasMany(EventLogs); 
User.hasMany(EventLogs); 
Event.hasMany(EventLogs);
module.exports = EventLogs;


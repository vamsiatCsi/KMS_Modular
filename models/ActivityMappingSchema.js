// const {Model, DataTypes} = require("sequelize");
// const sequelize = require("../config/database");
// const Activity = require('./ActivitySchema');
// const User = require('./UserSchema');
// const Key = require('./KeySchema');

// class ActivityMapping extends Model {}

// ActivityMapping.init({
//     activityId: {
//         type: DataTypes.INTEGER,
//         model: 'activities', 
//         referencesKey: 'id',
//         allowNull: false 
//     },
//     keyId: {
//         type: DataTypes.INTEGER,
//         model: 'keys', 
//         referencesKey: 'id',
//         allowNull: false 
//     },
//     userId: {
//         type: DataTypes.INTEGER,
//         model: 'users', 
//         referencesKey: 'id',
//         allowNull: false 
//     }
// }, 
// {
//     sequelize,
//     modelName: 'activitymapping',
//   //  timestamps: false
// })

// Activity.hasMany(ActivityMapping); 
// Key.hasMany(ActivityMapping); 
// User.hasMany(ActivityMapping); 
// module.exports = ActivityMapping;
const {Model, DataTypes} = require("sequelize");
class Smtp extends Model {}
//const Site = require('./SiteSchema');
Smtp.init({
    host: {
        type: DataTypes.STRING,
        allowNull: false
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    port: {
        type: DataTypes.STRING,
        allowNull: false
    },
    senderId: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'smtp',
    paranoid: false,
  //  timestamps: false
})
//Site.hasOne(Enterprise); 
module.exports = Smtp;


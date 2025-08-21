const {Model, DataTypes} = require("sequelize");
class Enterprise extends Model {}
//const Site = require('./SiteSchema');
Enterprise.init({
    ipAddress: {
        type: DataTypes.STRING,
        allowNull: false
    },
    port: {
        type: DataTypes.STRING,
        allowNull: false
    },
    url: {
        type: DataTypes.STRING,
        allowNull: false
    },
//     siteId:{
//         type: DataTypes.INTEGER,
//         model: 'sites', 
//         referencesKey: 'id',
//         allowNull: false
//   }
}, {
    sequelize,
    modelName: 'enterprise',
    paranoid: false,
  //  timestamps: false
})
//Site.hasOne(Enterprise); 
module.exports = Enterprise;


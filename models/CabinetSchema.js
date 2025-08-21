const {Model, DataTypes} = require("sequelize");
class Cabinet extends Model {}
const Site = require('./SiteSchema');
Cabinet.init({
    cabinetName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    doors: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    strips: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false
    },
    timeoutForDoor: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    timeoutForBattery: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    ipAddress: {
        type: DataTypes.STRING,
        allowNull: false
    },
    subnetMask: {
        type: DataTypes.STRING,
        allowNull: false
    },
    gateway: {
        type: DataTypes.STRING,
        allowNull: false
    },
    primaryDNS: {
        type: DataTypes.STRING,
        allowNull: false
    },
    secondaryDNS: {
        type: DataTypes.STRING,
        allowNull: true
    },
    siteId:{
        type: DataTypes.INTEGER,
        model: 'sites', 
        referencesKey: 'id',
        allowNull: false
  }
}, {
    sequelize,
    modelName: 'cabinet',
    paranoid: false,
  //  timestamps: false
})

Site.hasOne(Cabinet); 
module.exports = Cabinet;


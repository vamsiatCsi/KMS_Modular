const {Model, DataTypes} = require("sequelize");
class Site extends Model {}

Site.init({
    siteName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    street: {
        type: DataTypes.STRING,
        allowNull: false
    },
    district: {
        type: DataTypes.STRING,
        allowNull: false
    },
    city: {
        type: DataTypes.STRING,
        allowNull: false
    },
    state: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pinCode: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    contactNumber: {
        type: DataTypes.STRING,
        allowNull: false
    },
    registrationNumber: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'site',
    paranoid: false,
  //  timestamps: false
})

module.exports = Site;


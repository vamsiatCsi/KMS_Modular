const {Model, DataTypes} = require("sequelize");

class KeyPeg extends Model {}

KeyPeg.init({
    peg_id: {
        type: DataTypes.NUMBER,
        allowNull: false,
        unique: true
    },
    keylist_no: {
        type: DataTypes.NUMBER,
        allowNull: true,
        //unique: true
    },
    keyslot_no: {
        type: DataTypes.NUMBER,
        allowNull: true,
        //unique: true
    }
}, {
    sequelize,
    modelName: 'key_peg',
    paranoid: false,
  //  timestamps: false
})

module.exports = KeyPeg;
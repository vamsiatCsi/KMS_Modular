const Sequelize= require("sequelize");

    const sequelize=new Sequelize("db_ams", "root", "Password@2021", {
    storage: "/home/ams-core/csiams.dev.sqlite",
    dialect: "sqlite",
 //   operatorsAliases: false

});

module.exports =sequelize;
global.sequelize=sequelize;

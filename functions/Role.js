const Role = require('../models/RoleSchema');


async function createRoleFn(reqData, callback){
    const createFunction= await Role.create(reqData)
    .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
  }

  async function retrieveRoleFn(reqData, callback){
    const retrieveFunction =
     await Role.findOne({
      where: reqData
    })
    .then(successData => {
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  }


  async function listRoleFn(reqDataQry, callback){
 
    const listFunction =
     await Role.findAll({
      where: reqDataQry,
      order: [
        ['updatedAt', 'DESC']
      ],
    })
    .then(successData => {
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  }


  
  async function updateRoleFn(reqData, conditionData, callback){
    await Role.update(reqData, {
        where: conditionData
      }).then(updatedData => {
        callback(null, updatedData)
        })
        .catch(err => {
            return callback(err)
        });
  }


  async function deleteRoleFn(reqData, callback){
    const retrieveFunction =
     await Role.findOne({
      where: reqData
    })
    .then(successData => {
      Role.destroy({
        where: reqData
      })
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  }



module.exports.createRoleFn = createRoleFn;
module.exports.retrieveRoleFn = retrieveRoleFn;
module.exports.listRoleFn = listRoleFn;
module.exports.updateRoleFn = updateRoleFn;
module.exports.deleteRoleFn = deleteRoleFn;
const Enterprise = require('../models/EnterpriseSchema');


async function createEnterpriseFn(reqData, callback){
  const createFunction= await Enterprise.create(reqData)
  .then(successData => {
  callback(null, successData)
  })
  .catch(err => {
      return callback(err)
  }); 
}


 async function retrieveEnterpriseFn(reqData, callback){
  const retrieveFunction =
   await Enterprise.findOne({
    where: reqData
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}

async function updateEnterpriseFn(reqData, conditionData, callback){
  await Enterprise.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}

module.exports.createEnterpriseFn = createEnterpriseFn;
module.exports.retrieveEnterpriseFn = retrieveEnterpriseFn;
module.exports.updateEnterpriseFn = updateEnterpriseFn;
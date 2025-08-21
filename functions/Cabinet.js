const Cabinet = require('../models/CabinetSchema');


async function createCabinetFn(reqData, callback){
  const createFunction= await Cabinet.create(reqData)
  .then(successData => {
  callback(null, successData)
  })
  .catch(err => {
      return callback(err)
  }); 
}


 async function retrieveCabinetFn(reqData, callback){
  const retrieveFunction =
   await Cabinet.findOne({
    where: reqData
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}


async function updateCabinetFn(reqData, conditionData, callback){
  await Cabinet.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}

module.exports.createCabinetFn = createCabinetFn;
module.exports.retrieveCabinetFn = retrieveCabinetFn;
module.exports.updateCabinetFn = updateCabinetFn;
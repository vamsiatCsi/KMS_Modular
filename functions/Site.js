const Site = require('../models/SiteSchema');


async function createSiteFn(reqData, callback){
  const createFunction= await Site.create(reqData)
  .then(successData => {
  callback(null, successData)
  })
  .catch(err => {
      return callback(err)
  }); 
}


 async function retrieveSiteFn(reqData, callback){
  const retrieveFunction =
   await Site.findOne({
    where: reqData
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}


async function updateSiteFn(reqData, conditionData, callback){
  await Site.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}

module.exports.createSiteFn = createSiteFn;
module.exports.retrieveSiteFn = retrieveSiteFn;
module.exports.updateSiteFn = updateSiteFn;
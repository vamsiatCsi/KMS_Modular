const Smtp = require('../models/SmtpSchema');


async function createSmtpFn(reqData, callback){
  const createFunction= await Smtp.create(reqData)
  .then(successData => {
  callback(null, successData)
  })
  .catch(err => {
      return callback(err)
  }); 
}


 async function retrieveSmtpFn(reqData, callback){
  const retrieveFunction =
   await Smtp.findOne({
    where: reqData
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}


async function updateSmtpFn(reqData, conditionData, callback){
  await Smtp.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}

module.exports.createSmtpFn = createSmtpFn;
module.exports.retrieveSmtpFn = retrieveSmtpFn;
module.exports.updateSmtpFn = updateSmtpFn;
const Notification = require('../models/NotificationSchema');


async function createNotificationFn(reqData, callback){
    const createFunction= await Notification.create(reqData)
    .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
  }

  async function retrieveNotificationFn(reqData, callback){
    const retrieveFunction =
     await Notification.findOne({
      where: reqData
    })
    .then(successData => {
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  }


  async function listNotificationFn(reqDataQry, callback){
 
    const listFunction =
     await Notification.findAll({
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


  
  async function updateNotificationFn(reqData, conditionData, callback){
    await Notification.update(reqData, {
        where: conditionData
      }).then(updatedData => {
        callback(null, updatedData)
        })
        .catch(err => {
            return callback(err)
        });
  }


  async function deleteNotificationFn(reqData, callback){
    const retrieveFunction =
     await Notification.findOne({
      where: reqData
    })
    .then(successData => {
      Notification.destroy({
        where: reqData
      })
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  }



module.exports.createNotificationFn = createNotificationFn;
module.exports.retrieveNotificationFn = retrieveNotificationFn;
module.exports.listNotificationFn = listNotificationFn;
module.exports.updateNotificationFn = updateNotificationFn;
module.exports.deleteNotificationFn = deleteNotificationFn;
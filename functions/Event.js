const Event = require('../models/EventSchema');


async function createEventFn(reqData, callback){
    const createFunction= await Event.create(reqData)
    .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
  }

  async function retrieveEventFn(reqData, callback){
    const retrieveFunction =
     await Event.findOne({
      where: reqData
    })
    .then(successData => {
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  }


  async function listEventFn(reqDataQry, callback){
 
    const listFunction =
     await Event.findAll({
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


  
  async function updateEventFn(reqData, conditionData, callback){
    await Event.update(reqData, {
        where: conditionData
      }).then(updatedData => {
        callback(null, updatedData)
        })
        .catch(err => {
            return callback(err)
        });
  }


  async function deleteEventFn(reqData, callback){
    const retrieveFunction =
     await Event.findOne({
      where: reqData
    })
    .then(successData => {
    Event.destroy({
        where: reqData
      })
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  }



module.exports.createEventFn = createEventFn;
module.exports.retrieveEventFn = retrieveEventFn;
module.exports.listEventFn = listEventFn;
module.exports.updateEventFn = updateEventFn;
module.exports.deleteEventFn = deleteEventFn;
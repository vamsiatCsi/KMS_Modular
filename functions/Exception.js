const Exception = require('../models/ExceptionSchema');
const Role = require ('../models/RoleSchema');
const Event = require('../models/EventSchema');

async function createExceptionFn(reqData, callback){
  const retrieveFunction =
  await 
//   Role.findOne({
//    where: {id: reqData.roleId}
//  })
//  .then(roleData => {
//    var pair = {roleName: roleData.roleName};
//    var reqData = {...reqData, ...pair}

   
//    Event.findOne({
//     where: {id: reqData.eventId}
//   })
//   .then(eventData => {
//     var pair = {eventName: eventData.eventName};
//     var reqData = {...reqData, ...pair}
// console.log("Requested Data ====>>>", reqData)
    Exception.create(reqData)
    .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
  //   })
  //   .catch(err => {
  //       return callback(err)
  //   }); 

  //  })
  //  .catch(err => {
  //      return callback(err)
  //  }); 
  
  }


 async function retrieveExceptionFn(reqData, callback){
  const retrieveFunction =
   await Exception.findOne({
    where: reqData
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    });
}


async function updateExceptionFn(reqData, conditionData, callback){
  await Exception.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}


async function listExceptionFn(reqDataQry, callback){
  Role.hasOne(Exception, {foreignKey: 'id'})
  Exception.belongsTo(Role, {foreignKey: 'roleId'})

  Event.hasOne(Exception, {foreignKey: 'id'})
  Exception.belongsTo(Event, {foreignKey: 'eventId'})
  const listFunction =
   await Exception.findAll({
    where: reqDataQry,
    include: [Role, Event],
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


async function deleteExceptionFn(reqData, callback){
  const retrieveFunction =
   await Exception.findOne({
    where: reqData
  })
  .then(successData => {
    Exception.destroy({
      where: reqData
    })
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    });
}


module.exports.createExceptionFn = createExceptionFn;
module.exports.listExceptionFn = listExceptionFn;
module.exports.retrieveExceptionFn = retrieveExceptionFn;
module.exports.updateExceptionFn = updateExceptionFn;
module.exports.deleteExceptionFn = deleteExceptionFn;
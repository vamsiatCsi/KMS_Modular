const Activity = require('../models/ActivitySchema');
const Key = require ('../models/KeySchema');
const ActivityMapping =require('../models/ActivityMappingSchema');
//const UserFn = require('../models')

async function createActivityFn(reqData, callback){
    const createFunction= await Activity.create(reqData)
    .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}


async function retrieveActivityFn(reqData, callback){
  //Activity.hasMany(ActivityMapping, {foreignKey: 'activityId'})
  //ActivityMapping.belongsTo(Activity, {foreignKey: 'id'})
  const retrieveFunction =
   await Activity.findOne({
    where: reqData,
  //  include: [ActivityMapping]
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    });
}


async function listActivityFn(reqDataQry, callback){

  const listFunction =
   await Activity.findAll({
    attributes: ['id','activityName','activityCode','timeLimit','frequency',
    'timeSlotFrom','timeSlotTo','weekDays','keyNames','userNames'
  ],
    where: reqDataQry,
    order: [
      ['activityCode', 'ASC']
    ],
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    });
}

async function deleteActivityFn(reqData, callback){
  const retrieveFunction =
   await Activity.findOne({
    where: reqData
  })
  .then(successData => {
    Activity.destroy({
      where: reqData
    })
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    });
}

async function updateActivityFn(reqData, conditionData, callback){
  await Activity.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}

module.exports.createActivityFn = createActivityFn;
module.exports.listActivityFn = listActivityFn;
module.exports.retrieveActivityFn = retrieveActivityFn;
module.exports.updateActivityFn = updateActivityFn;
module.exports.deleteActivityFn = deleteActivityFn;
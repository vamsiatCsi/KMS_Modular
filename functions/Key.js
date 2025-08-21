const Key = require('../models/KeySchema');
const KeyPeg = require('../models/KeyPegsSchema');
const EmergencyDoor = require('../models/EmergencyDoorsSchema')
//const User = require('../models/UserSchema');
const Sequelize = require('sequelize');

async function createKeyFn(reqData, callback){
    const createFunction= await Key.create(reqData)
    .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
  }




async function listKeyFn(reqDataQry, callback){
 
  const listFunction =
   await Key.findAll({
    attributes: ['id','keyName','description','color','keyAtDoor','keyStrip','keyPosition','keyLocation',
    'keyStatus','keyTakenByUser','createdAt','current_pos_strip_id','current_pos_slot_no','keyTakenAtTime'
    ],
    where: reqDataQry,
    order: 
    [
      ['keyStrip', 'ASC'],
      ['keyPosition', 'ASC'],
    ],
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    });
}

/* async function listKeyStatusFn(reqDataQry, callback){
  User.hasOne(Key, {foreignKey: 'id'})
  Key.belongsTo(User, {foreignKey: 'keyTakenBy'})

  const listFunction =
   await Key.findAll({
    where: reqDataQry,
    include: [User],
    order: 
    [
      ['keyStrip', 'ASC'],
      ['keyPosition', 'ASC'],
    ],
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
} */

async function retrieveKeyFn(reqData, callback){
  console.log("Requested Key Data==>>", reqData)
  const retrieveFunction =
    await Key.findOne({
    where: reqData
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}

async function updateKeyFn(reqData, conditionData, callback){
  await Key.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}

async function openEmDoorFn(reqData, conditionData, callback){
  await EmergencyDoor.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}

async function closeEmDoorFn(reqData, conditionData, callback){
  await EmergencyDoor.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}

async function deleteKeyFn(reqData, callback){
  const retrieveFunction =
    await Key.findOne({
    where: reqData
  })
  .then(successData => {
    Key.destroy({
      where: reqData
    })
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}

async function retrieveKeyPegFn(reqData, callback){
  console.log("Requested Peg Data==>>", reqData)
  const retrieveFunction =
    await KeyPeg.findOne({
    where: reqData
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    });
}
 
module.exports.createKeyFn = createKeyFn;
module.exports.listKeyFn = listKeyFn;
module.exports.retrieveKeyFn = retrieveKeyFn;
module.exports.updateKeyFn = updateKeyFn;
module.exports.deleteKeyFn = deleteKeyFn;
module.exports.retrieveKeyPegFn = retrieveKeyPegFn;
module.exports.openEmDoorFn = openEmDoorFn;
module.exports.closeEmDoorFn = closeEmDoorFn;
//module.exports.listKeyStatusFn = listKeyStatusFn;
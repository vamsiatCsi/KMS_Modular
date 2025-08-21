const EventLogs = require('../models/EventLogsSchema');
const User = require('../models/UserSchema');
const Key = require('../models/KeySchema');
const Activity = require('../models/ActivitySchema');
const Event = require('../models/EventSchema');
const AccessLog = require('../models/AccessLogSchema');
const Sequelize = require('sequelize');
//const moment = require('moment');
const { Op } = require("sequelize");

async function createEventLogsFn(reqData, callback){
    const createFunction= await EventLogs.create(reqData)
    .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
  }

  // async function retrieveEventLogsFn(reqData, callback){
  //   const retrieveFunction =
  //    await EventLogs.findOne({
  //     where: reqData
  //   })
  //   .then(successData => {
  //     callback(null, successData)
  //     })
  //     .catch(err => {
  //         return callback(err)
  //     }); 
  // }


  async function listEventLogsFn(reqDataQry, callback){
    User.hasOne(EventLogs, {foreignKey: 'id'})
    EventLogs.belongsTo(User, {foreignKey: 'userId'})
  
    Event.hasOne(EventLogs, {foreignKey: 'id'})
    EventLogs.belongsTo(Event, {foreignKey: 'eventId'})

    Key.hasOne(EventLogs, {foreignKey: 'id'})
    EventLogs.belongsTo(Key, {foreignKey: 'keyId'})

    Activity.hasOne(EventLogs, {foreignKey: 'id'})
    EventLogs.belongsTo(Activity, {foreignKey: 'activityId'})

    const listFunction =
     await EventLogs.findAll({
      attributes: ['id','timeStamp','event_type','activityId','loginType','acknowledgeStatus'],
      where: reqDataQry,
      include: [
        {model: User,
        attributes: ['name'],
        }, 
        {model: Event,
        attributes: ['eventName']
        },
        {model: Key,
        attributes: ['keyName','description']
        }, 
        {model: Activity,
        attributes: []
        }
      ],
       order: [
        ['timeStamp', 'DESC']
      ]
      ,
    })
    .then(successData => {
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  }


  async function topKeysFn(reqDataQry, callback){
    Key.hasOne(EventLogs, {foreignKey: 'id'})
    EventLogs.belongsTo(Key, {foreignKey: 'keyId'})
  

    const listFunction =
     await EventLogs.findAll({
      where: reqDataQry,
      include: [
        {model: Key,
        attributes: ['keyName'],
        } ],
    attributes: ['keyId','timeStamp',
    [Sequelize.fn('count', Sequelize.col('keyId')), 'count']],
    order: [[Sequelize.literal('count'), 'DESC']],
    group: ['keyId'],
      limit: 5,
    })
    .then(successData => {
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      });
  }





  /* async function topUsersFn(reqDataQry, callback){
    User.hasOne(EventLogs, {foreignKey: 'id'})
    EventLogs.belongsTo(User, {foreignKey: 'userId'})
  

    const listFunction =
     await EventLogs.findAll({
      // where: {
      //   createdAt: {
      //     [Sequelize.gte]: moment().subtract(7, 'days').toDate()
      //   }},
      include: [User],
      attributes: ['userId', [Sequelize.fn('count', Sequelize.col('userId')), 'count']],
      group: ['userId'],
      order: [[Sequelize.literal('count'), 'DESC']],
      limit: 5,
    })
    .then(successData => {
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      }); 
  } */

  async function topUsersFn(reqDataQry, callback){
    User.hasOne(EventLogs, {foreignKey: 'id'})
    EventLogs.belongsTo(User, {foreignKey: 'userId'})
  

    const listFunction =
     await EventLogs.findAll({
      where: reqDataQry,
      include: [
        {model: User,
        attributes: ['name'],
        paranoid: false
      }],
      attributes: ['userId', [Sequelize.fn('count', Sequelize.col('userId')), 'count']],
      group: ['userId'],
      order: [[Sequelize.literal('count'), 'DESC']],
      limit: 5,
    })
    .then(successData => {
      callback(null, successData)
      })
      .catch(err => {
          return callback(err)
      });
  }

  async function ackCountFn(reqData, callback){
    await EventLogs.findAll({
        where: {
          [Op.and]: [{ event_type: 2 }, { acknowledgeStatus:{[Op.is]: null} }]
        },
        attributes: ['id', [Sequelize.fn('count', Sequelize.col('id')), 'count']]
      }).then(successData => {
        //console.log("Ack Count data===>>>", successData)
        callback(null, successData)
        })
        .catch(err => {
            return callback(err)
        });
  }



  async function updateFn(reqData, conditionData, callback){
    await EventLogs.update(reqData, {
        where: conditionData
      }).then(successData => {
        console.log("Updated data===>>>", successData)
        callback(null, successData)
        })
        .catch(err => {
            return callback(err)
        });
  }



module.exports.createEventLogsFn = createEventLogsFn;
//module.exports.retrieveEventLogsFn = retrieveEventLogsFn;
module.exports.listEventLogsFn = listEventLogsFn;
module.exports.topUsersFn = topUsersFn;
module.exports.topKeysFn = topKeysFn;
module.exports.updateFn = updateFn;
module.exports.ackCountFn = ackCountFn;
//module.exports.deleteEventLogsFn = deleteEventLogsFn;
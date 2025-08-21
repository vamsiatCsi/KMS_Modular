const User = require('../models/UserSchema');
const Role = require ('../models/RoleSchema');
const Sequelize = require('sequelize');

// async function createUserFn(reqData, callback){
//   const retrieveFunction =
//    await Role.findOne({
//     where: {id: reqData.roleId}
//   })
//   .then(successData => {
//     var pair ={roleName: successData.roleName}
//     reqData = {...reqData, ...pair}
//     console.log(reqData)
//    User.create(reqData)
//     .then(successData => {
//     callback(null, successData)
//     })
//     .catch(err => {
//         return callback(err)
//     }); 
//     })
//     .catch(err => {
//         return callback(err)
//     }); 
    
//   }

async function createUserFn(reqData, callback){
  const retrieveFunction =
   await 
   User.create(reqData)
    .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
    
  }
 async function retrieveUserFn(reqData, callback){
  Role.hasOne(User, {foreignKey: 'id'})
  User.belongsTo(Role, {foreignKey: 'roleId'})
  const retrieveFunction =
   await User.findOne({
    where: reqData,
    include: [Role]
  })
  .then(successData => {
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}


async function updateUserFn(reqData, conditionData, callback){
  await User.update(reqData, {
      where: conditionData
    }).then(updatedData => {
      callback(null, updatedData)
      })
      .catch(err => {
          return callback(err)
      });
}



async function listUserFn(reqDataQry, callback){
  Role.hasOne(User, {foreignKey: 'id'})
  User.belongsTo(Role, {foreignKey: 'roleId'})
  const listFunction =
   await User.findAll({
    attributes:['id','name','email','mobileNumber','validityFrom','validityTo',
    'pinCode','cardNo','lastLoginDate','isActive','createdAt'],
    where: reqDataQry,
    include: [
      {
        model : Role,
        attributes : ['roleName'],
        where: {
          roleName : { [Sequelize.Op.not]: 'Admin' }
        }
      }],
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


async function deleteUserFn(reqData, callback){
  const retrieveFunction =
   await User.findOne({
    where: reqData
  })
  .then(successData => {
    User.destroy({
      where: reqData
    })
    callback(null, successData)
    })
    .catch(err => {
        return callback(err)
    }); 
}







module.exports.createUserFn = createUserFn;
 module.exports.listUserFn = listUserFn;
 module.exports.retrieveUserFn = retrieveUserFn;
 module.exports.updateUserFn = updateUserFn;
 module.exports.deleteUserFn = deleteUserFn;

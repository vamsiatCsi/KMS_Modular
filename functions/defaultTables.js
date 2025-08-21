const User = require('../functions/User');
const Role = require('../functions/Role');

async function defaultTablesFn(){
  Role.retrieveRoleFn(
    {
      roleName: 'Admin'
    },
  function(err, successData) {
    if (err)
    {
      console.log("Error message for searching Admin==>>", err.message);
    }
    else if (successData)
    {
      console.log("Admin found", successData.dataValues);
    }
    else{
      // Create Role
      Role.createRoleFn({
        roleName: 'Admin'
      },
      function(err, successData) {
        if (err) {
          console.log("Error message for creating Role==>>", err.message)
        } else if(successData) {
         console.log("Role created successfully", successData.dataValues);
         console.log("Admin User Not Found");
         console.log("Creating Admin....");


         // Create User
         User.createUserFn({
           pinCode: '12345',
           roleId: successData.dataValues.id,
           roleName: successData.dataValues.roleName,
           isActive: '1'
         },
         function(err, successData) {
           if (err) {
             console.log("Error message for creating Admin==>>", err.message)
           } else if(successData) {
            console.log("Admin created successfully. ", successData.dataValues)
           }
           else{
            console.log('Oops! Something went wrong');
           }
         })
        }
        else{
         console.log('Oops! Something went wrong while creating role');
        }
      })
     
    }
  });
  }

module.exports.defaultTablesFn = defaultTablesFn;

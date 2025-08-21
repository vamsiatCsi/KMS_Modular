const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const User = require('../../functions/User');
const Role = require('../../functions/Role')
const Sequelize = require('sequelize')
let verifyToken = require('../../middleware/verifyToken');


router.post('/create',
 verifyToken,
  function(req, response) {
   
        if(req.body.pinCode && req.body.name && req.body.role && req.body.isActive &&
          req.body.email && req.body.mobileNumber && req.body.validityFrom && req.body.validityTo)
        {
        queryData={
          pinCode: req.body.pinCode,
          name: req.body.name,
          email: req.body.email,
          mobileNumber: req.body.mobileNumber,
          validityFrom: req.body.validityFrom,
          validityTo: req.body.validityTo,
          roleId: req.body.role,
          isActive: req.body.isActive,
          cabinetId: 1
        }
        // Role.retrieveRoleFn(
        //   {id: req.body.role},
        //   function(err, roleData) {
        //     if (err) {
        //       response.status(500).send({
        //         message:
        //           err.message || "Some error occurred while creating farmers."
        //       });
        //     } else if(roleData) {
        //      var pair = {roleName: roleData.roleName}
        //      queryData = {...queryData, ...pair}
            console.log("Called user API===>>>", queryData);
             User.createUserFn(
               queryData,
               function(err, successData) {
                 if (err) {
                   response.status(500).send({
                     message:
                       err.message || "Some error occurred while creating user."
                   });
                 } else if(successData) {
                   result = {
                     status: true,
                     message: 'User created successfully',
                     data: successData
                   };
                   response.send(result);
                   response.end;
                 }
                 else{
                   result = {
                     status: false,
                     message: 'Oops! Something went wrong'
                   };
                   response.send(result);
                   response.end;
                 }
               }
             );


            // }
            // else{
            //   result = {
            //     status: false,
            //     message: 'Oops! Something went wrong'
            //   };
            //   response.send(result);
            //   response.end;
            // }
         // }
       // )
       
        }
        else{
            var unformedRequest = Response.noProperFormatRequest;
            response.send(unformedRequest);
            response.end;
        }
  });

  router.post('/list', 
verifyToken,
 function(req, response) {
  console.log("api called");

    User.listUserFn(
      {name: { [Sequelize.Op.not]: null }},
      function(err, successData) {
        if (err) {
          response.status(500).send({
            message:
              err.message || "Some error occurred while fetching users."
          });
        } else if(successData) {
          console.log(successData);
         
          result = {
            status: true,
            message: 'User fetched successfully',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else{

        }
       
     
     });
   
    
        
              }
            );


            
  router.post('/retrieve', 
  verifyToken,
   function(req, response) {
    console.log("api called");
    
      if(req.body.userId)
      {
      User.retrieveUserFn(
        {id: req.body.userId},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              message:
                err.message || "Some error occurred while fetching users"
            });
          } else if(successData) {
           
            result = {
              status: true,
              message: 'User fetched successfully',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: true,
              message: 'Not found',
            };
            response.send(result);
            response.end;
          }
       });
     
      }
                }
              );



  router.post('/update',
    verifyToken,
    function(req, response) {
      
          if(req.body.pinCode && req.body.name && req.body.role && req.body.userId && req.body.isActive &&
            req.body.email && req.body.mobileNumber && req.body.validityFrom && req.body.validityTo && req.body.userId)
          {
          queryData={
            pinCode: req.body.pinCode,
            name: req.body.name,
            email: req.body.email,
            mobileNumber: req.body.mobileNumber,
            validityFrom: req.body.validityFrom,
            validityTo: req.body.validityTo,
            roleId: req.body.role,
            isActive: req.body.isActive
          }
          console.log("Called user API===>>>", queryData);
            User.updateUserFn(
              queryData,
              {id: req.body.userId},
              function(err, successData) {
                if (err) {
                  response.status(500).send({
                    message:
                      err.message || "Some error occurred while updating users."
                  });
                } else if(successData) {
                  result = {
                    status: true,
                    message: 'User updated successfully',
                    data: successData
                  };
                  response.send(result);
                  response.end;
                }
                else{
                  result = {
                    status: false,
                    message: 'Oops! Something went wrong'
                  };
                  response.send(result);
                  response.end;
                }
              }
            );
          }
          else{
              var unformedRequest = Response.noProperFormatRequest;
              response.send(unformedRequest);
              response.end;
          }
    });


  router.post('/delete', verifyToken,
  function(req, response) {
      if(req.body.userId)
      {
    // console.log("Key retrieve API called")
      User.deleteUserFn(
        {id: req.body.userId},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while fetching user data."
            });
          } else if(successData) {
            result = {
              status: true,
              message: 'User deleted successfully',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: false,
              error: 'User data not found'
            };
            response.send(result);
            response.end;
          }
      });
                }
                else{
                var unformedRequest = Response.noProperFormatRequest;
                response.send(unformedRequest);
                response.end;
                }}
              );







                         



module.exports = router;

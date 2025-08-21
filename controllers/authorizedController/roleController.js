const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Role = require('../../functions/Role');
const Sequelize = require('sequelize');
let verifyToken = require('../../middleware/verifyToken');



router.post('/create',
 verifyToken,
  function(req, response) {
   
        if(req.body.roleName
          )
        {
        queryData={
         roleName: req.body.roleName,
         cabinetId: 1
        }
          Role.createRoleFn(
            queryData,
            function(err, successData) {
              if (err) {
                response.status(500).send({
                  error:
                    err.message || "Some error occurred while creating key."
                });
              } else if(successData) {
                result = {
                  status: true,
                  message: 'Role created successfully',
                  data: successData
                };
                response.send(result);
                response.end;
              }
              else{
                result = {
                  status: false,
                  error: 'Oops! Something went wrong'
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
            
  router.post('/list', verifyToken,
   function(req, response) {
    
      console.log("Key List API called")
      Role.listRoleFn(
        {roleName: { [Sequelize.Op.not]: 'Admin' }},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while fetching key data."
            });
          } else if(successData) {
            result = {
              status: true,
              message: 'Role data Found',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: false,
              error: 'Role data not found',
            };
            response.send(result);
            response.end;
          }
       });
     
      
          
                }
              );

router.post('/retrieve', verifyToken,
function(req, response) {
    if(req.body.roleId)
    {
  // console.log("Key retrieve API called")
  Role.retrieveRoleFn(
      {id: req.body.roleId},
      function(err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching key data."
          });
        } else if(successData) {
          result = {
            status: true,
            message: 'Role data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else{
          result = {
            status: false,
            error: 'Role data not found',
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


 
router.post('/update', verifyToken,
// verifyToken,
  function(req, response) {
   
        if(req.body.roleName && req.body.roleId
          )
        {
        queryData={
         roleName: req.body.roleName
        }
          Role.updateRoleFn(
            queryData,
            {id: req.body.roleId},
            function(err, successData) {
              if (err) {
                response.status(500).send({
                  error:
                    err.message || "Some error occurred while creating key."
                });
              } else if(successData) {
                result = {
                  status: true,
                  message: 'Role updated successfully',
                  data: successData
                };
                response.send(result);
                response.end;
              }
              else{
                result = {
                  status: false,
                  error: 'Oops! Something went wrong'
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
      if(req.body.roleId)
      {
     console.log("Key retrieve API called")
     Role.deleteRoleFn(
       {id: req.body.roleId},
       function(err, successData) {
         if (err) {
           response.status(500).send({
             error:
               err.message || "Some error occurred while fetching key data."
           });
         } else if(successData) {
           result = {
             status: true,
             message: 'Role deleted successfully',
             data: successData
           };
           response.send(result);
           response.end;
         }
         else{
           result = {
             status: false,
             error: 'Role data not found'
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

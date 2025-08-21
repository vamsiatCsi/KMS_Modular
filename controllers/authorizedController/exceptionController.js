const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Exception = require('../../functions/Exception');
let verifyToken = require('../../middleware/verifyToken');


router.post('/create',
 verifyToken,
  function(req, response) {
   
        if(req.body.escalation && req.body.exceptionName && req.body.roleId && req.body.eventId && req.body.level)
        {
        queryData={
          exceptionName: req.body.exceptionName,
          escalation: req.body.escalation,
          level: req.body.level,
         roleId: req.body.roleId,
         eventId: req.body.eventId
        }
        console.log("Called user API===>>>", queryData);
         Exception.createExceptionFn(
            queryData,
            function(err, successData) {
              if (err) {
                response.status(500).send({
                  message:
                    err.message || "Some error occurred while creating farmers."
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

   Exception.listExceptionFn(
      {},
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
    
      if(req.body.exceptionId)
      {
      Exception.retrieveExceptionFn(
        {id: req.body.exceptionId},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              message:
                err.message || "Some error occurred while fetching users"
            });
          } 
          else if(successData) {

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
      
          if(req.body.escalation && req.body.exceptionName && req.body.roleId && req.body.eventId && req.body.level)
          {
          queryData={
            exceptionName: req.body.exceptionName,
            escalation: req.body.escalation,
            level: req.body.level,
            roleId: req.body.roleId,
            eventId: req.body.eventId
          }
          console.log("Called user API===>>>", queryData);
            Exception.updateExceptionFn(
              queryData,
              {id: req.body.exceptionId},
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
      if(req.body.exceptionId)
      {
    // console.log("Key retrieve API called")
    Exception.deleteExceptionFn(
        {id: req.body.exceptionId},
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
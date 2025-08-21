const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Event = require('../../functions/Event');
const Sequelize = require('sequelize')
let verifyToken = require('../../middleware/verifyToken');



router.post('/create',
 verifyToken,
  function(req, response) {
   
        if(req.body.eventName
          )
        {
        queryData={
         eventName: req.body.eventName
        }
          Event.createEventFn(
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
                  message: 'Event created successfully',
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
      Event.listEventFn(
       {},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while fetching key data."
            });
          } else if(successData) {
            result = {
              status: true,
              message: 'Event data Found',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: false,
              error: 'Event data not found',
            };
            response.send(result);
            response.end;
          }
       });
     
      
          
                }
              );

router.post('/retrieve', verifyToken,
function(req, response) {
    if(req.body.eventId)
    {
  // console.log("Key retrieve API called")
  Event.retrieveEventFn(
      {id: req.body.eventId},
      function(err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching key data."
          });
        } else if(successData) {
          result = {
            status: true,
            message: 'Event data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else{
          result = {
            status: false,
            error: 'Event data not found',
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


 
router.post('/update',
 verifyToken,
  function(req, response) {
   
        if(req.body.eventName && req.body.eventId
          )
        {
        queryData={
         eventName: req.body.eventName
        }
         Event.updateEventFn(
            queryData,
            {id: req.body.eventId},
            function(err, successData) {
              if (err) {
                response.status(500).send({
                  error:
                    err.message || "Some error occurred while creating key."
                });
              } else if(successData) {
                result = {
                  status: true,
                  message: 'Event created successfully',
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
      if(req.body.eventId)
      {
     console.log("Key retrieve API called")
     Event.deleteEventFn(
       {id: req.body.eventId},
       function(err, successData) {
         if (err) {
           response.status(500).send({
             error:
               err.message || "Some error occurred while fetching key data."
           });
         } else if(successData) {
           result = {
             status: true,
             message: 'Event deleted successfully',
             data: successData
           };
           response.send(result);
           response.end;
         }
         else{
           result = {
             status: false,
             error: 'Event data not found'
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

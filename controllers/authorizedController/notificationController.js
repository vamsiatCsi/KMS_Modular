const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Notification = require('../../functions/Notification');
//const Sequelize = require('sequelize')


router.post('/create',
// verifyToken,
  function(req, response) {
   
        if(req.body.emails && req.body.eventIds && req.body.eventNames
          )
        {
        queryData={
         emails: req.body.emails,
         eventIds: req.body.eventIds,
         eventNames: req.body.eventNames
        }
          Notification.createNotificationFn(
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
                  message: 'Notification created successfully',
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
            
  router.post('/list',
   function(req, response) {
    
      console.log("Key List API called")
      Notification.listNotificationFn(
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
              message: 'Notification data Found',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: false,
              error: 'Notification data not found',
            };
            response.send(result);
            response.end;
          }
       });
     
      
          
                }
              );

              router.post('/retrieve',
              function(req, response) {
                  if(req.body.notificationId)
                  {
                // console.log("Key retrieve API called")
                Notification.retrieveNotificationFn(
                   {id: req.body.notificationId},
                   function(err, successData) {
                     if (err) {
                       response.status(500).send({
                         error:
                           err.message || "Some error occurred while fetching key data."
                       });
                     } else if(successData) {
                       result = {
                         status: true,
                         message: 'Notification data Found',
                         data: successData
                       };
                       response.send(result);
                       response.end;
                     }
                     else{
                       result = {
                         status: false,
                         error: 'Notification data not found',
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
// verifyToken,
  function(req, response) {
   
        if(req.body.notificationId
          )
        {
        queryData={
            emails: req.body.emails,
            eventIds: req.body.eventIds,
            eventNames: req.body.eventNames
           
        }
          Notification.updateNotificationFn(
            queryData,
            {id: req.body.notificationId},
            function(err, successData) {
              if (err) {
                response.status(500).send({
                  error:
                    err.message || "Some error occurred while creating key."
                });
              } else if(successData) {
                result = {
                  status: true,
                  message: 'Notification created successfully',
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


  router.post('/delete',
  function(req, response) {
      if(req.body.notificationId)
      {
     console.log("Key retrieve API called")
     Notification.deleteNotificationFn(
       {id: req.body.notificationId},
       function(err, successData) {
         if (err) {
           response.status(500).send({
             error:
               err.message || "Some error occurred while fetching key data."
           });
         } else if(successData) {
           result = {
             status: true,
             message: 'Notification deleted successfully',
             data: successData
           };
           response.send(result);
           response.end;
         }
         else{
           result = {
             status: false,
             error: 'Notification data not found'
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

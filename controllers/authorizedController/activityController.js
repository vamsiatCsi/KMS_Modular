const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Activity = require('../../functions/Activity');
//const Key = require('../../functions/Key')
//const ActivityMapping = require('../../functions/ActivityMapping')
let verifyToken = require('../../middleware/verifyToken');



router.post('/create',
 verifyToken,
  function(req, response) {
        if(req.body.activityName && req.body.timeLimit && req.body.frequency && req.body.timeSlotFrom && req.body.timeSlotTo
          && req.body.weekDays
          //&& req.body.activityMapping
          && req.body.users && req.body.keys &&
          req.body.keyNames && req.body.userNames
          && req.body.activityCode
          )
        {
        queryData={
          activityName: req.body.activityName,
          timeLimit: req.body.timeLimit,
          frequency: req.body.frequency,
          timeSlotFrom: req.body.timeSlotFrom,
          timeSlotTo: req.body.timeSlotTo,
          users: req.body.users,
          keys: req.body.keys,
          keyNames: req.body.keyNames,
          userNames: req.body.userNames,
          weekDays: req.body.weekDays,
          activityCode: req.body.activityCode
        }
        console.log("Called Activity API===>>>", queryData);
          Activity.createActivityFn(
            queryData,
            function(err, successData) {
              if (err) {
                response.status(500).send({
                  message:
                    err.message || "Some error occurred while creating activity."
                });
              } else if(successData) {
               // console.log("Activity Id", successData.id);


                // var activityMappingData = JSON.parse(JSON.stringify(req.body.activityMapping));
                // var finalActivityMappingData=[];

                // for (i = 0; i < activityMappingData.length; i++) {
                //   var pair = {
                //       activityId: successData.id,
                //       userId: activityMappingData[i].userId,
                //       keyId: activityMappingData[i].keyId
                //   }
                //   finalActivityMappingData.push(pair);
                // }
                // console.log(finalActivityMappingData)
                  // ActivityMapping.createActivityMappingFn(
                  //   finalActivityMappingData,
                  //   function(err, successData) {
                  //     if(err)
                  //     {
                  //       response.status(500).send({
                  //         message:
                  //           err.message || "Some error occurred while creating activity."
                  //       });
                  //     }
                  //     else if(successData)
                  //     {
                        result = {
                          status: true,
                          message: 'Activity created successfully'
                        };
                        response.send(result);
                        response.end;
                    //   }
                    //   else{
                    //     result = {
                    //       status: false,
                    //       message: 'Oops! Something went wrong'
                    //     };
                    //     response.send(result);
                    //     response.end;
                    //   }
                    // })
               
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
       // console.log(response)
  });

  router.post('/list', 
//verifyToken,
 function(req, response) {
 // console.log("api called");
 // var keyNamesFinal=[];
    Activity.listActivityFn(
      {},
      function(err, successData) {
        if (err) {
          response.status(500).send({
            message:
              err.message || "Some error occurred while fetching activity."
          });
        } else if(successData) {
          result = {
            status: true,
            message: 'Activity fetched successfully',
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
    
      if(req.body.activityId)
      {
      Activity.retrieveActivityFn(
        {id: req.body.activityId},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              message:
                err.message || "Some error occurred while fetching users"
            });
          } else if(successData) {
           
            result = {
              status: true,
              message: 'Activity fetched successfully',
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
      
            if(req.body.activityName && req.body.timeLimit && req.body.frequency && req.body.timeSlotFrom && req.body.timeSlotTo
            && req.body.weekDays 
            //&& req.body.activityMapping
            && req.body.users && req.body.keys &&
            req.body.keyNames && req.body.userNames &&
            req.body.activityCode
            )
          {
          queryData={
            activityName: req.body.activityName,
            timeLimit: req.body.timeLimit,
            frequency: req.body.frequency,
            timeSlotFrom: req.body.timeSlotFrom,
            timeSlotTo: req.body.timeSlotTo,
            users: req.body.users,
            keys: req.body.keys,
            keyNames: req.body.keyNames,
            userNames: req.body.userNames,
            weekDays: req.body.weekDays,
            activityCode: req.body.activityCode
          }
          console.log("Called user API===>>>", queryData);
            Activity.updateActivityFn(
              queryData,
              {id: req.body.activityId},
              function(err, successData) {
                if (err) {
                  response.status(500).send({
                    message:
                      err.message || "Some error occurred while updating users."
                  });
                } else if(successData) {
                  result = {
                    status: true,
                    message: 'Activity updated successfully',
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
      if(req.body.activityId)
      {
    // console.log("Key retrieve API called")
      Activity.deleteActivityFn(
        {id: req.body.activityId},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while fetching user data."
            });
          } else if(successData) {
            result = {
              status: true,
              message: 'Activity deleted successfully',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: false,
              error: 'Activity data not found'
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

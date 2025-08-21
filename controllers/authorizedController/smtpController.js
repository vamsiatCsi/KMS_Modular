const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Smtp = require('../../functions/Smtp');
let verifyToken = require('../../middleware/verifyToken');


            
  router.post('/retrieve', verifyToken,
   function(req, response) {
    // var cabinetDataQry = {
    //   id: req.body.cabinetId
    //   };
      // if(req.body.cabinetId)
      // {
    //  console.log("Cabinet retrieve API called")
      Smtp.retrieveSmtpFn(
        {},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while fetching Smtp data."
            });
          } else if(successData) {
            result = {
              status: true,
              message: 'Smtp data Found',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: false,
              error: 'Smtp data not found',
            };
            response.send(result);
            response.end;
          }
       });
     
      // }
      // else{
      //   result = {
      //     status: true,
      //     message: 'No Cabinet Found',
      //   };
      //   response.send(result);
      //   response.end;
      // }
          
                }
              );


router.post('/update', verifyToken,
  function(req, response) {
        if(req.body.username && 
          req.body.port && req.body.password && req.body.senderId &&
          req.body.host
          )
        {
SmtpData={
  host: req.body.host,
  username: req.body.username,
  password: req.body.password,
  port: req.body.port,
  senderId: req.body.senderId
}
       if(req.body.smtpId)
       {
         // Update Cabinet
         Smtp.updateSmtpFn(
          SmtpData,
          {id: req.body.smtpId},
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while updating Smtp data"
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Smtp Updated successfully',
                data: successData
              };
              response.send(result);
              response.end;
            }
            else{
              result = {
                status: false,
               error: 'Oops! Something went wrong while updating Smtp data'
              };
              response.send(result);
              response.end;
            }
          }
        );
       }
       else{
         // Create Cabinet
         Smtp.createSmtpFn(
          SmtpData,
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while creating Smtp."
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Smtp created successfully',
                data: successData
              };
              response.send(result);
              response.end;
            }
            else{
              result = {
                status: false,
                error: 'Oops! Something went wrong while creating Smtp'
              };
              response.send(result);
              response.end;
            }
          }
        );
       }
        }
        else{
            var unformedRequest = Response.noProperFormatRequest;
            response.send(unformedRequest);
            response.end;
        }
  });
module.exports = router;

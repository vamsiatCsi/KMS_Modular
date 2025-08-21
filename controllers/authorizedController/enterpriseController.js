const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Enterprise = require('../../functions/Enterprise');
let verifyToken = require('../../middleware/verifyToken');


  router.post('/retrieve', verifyToken,
   function(req, response) {
    // var cabinetDataQry = {
    //   id: req.body.cabinetId
    //   };
      // if(req.body.cabinetId)
      // {
    //  console.log("Cabinet retrieve API called")
      Enterprise.retrieveEnterpriseFn(
        {},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while fetching enterprise data."
            });
          } else if(successData) {
            result = {
              status: true,
              message: 'Enterprise data Found',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: false,
              error: 'Enterprise data not found',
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
        if(req.body.ipAddress && 
          req.body.port &&
          req.body.url
          )
        {
enterpriseData={
          ipAddress: req.body.ipAddress,
          port: req.body.port,
         url: req.body.url
}
       if(req.body.enterpriseId)
       {
         // Update Cabinet
         Enterprise.updateEnterpriseFn(
          enterpriseData,
          {id: req.body.enterpriseId},
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while updating enterprise data"
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Enterprise Updated successfully',
                data: successData
              };
              response.send(result);
              response.end;
            }
            else{
              result = {
                status: false,
               error: 'Oops! Something went wrong while updating enterprise data'
              };
              response.send(result);
              response.end;
            }
          }
        );
       }
       else{
         // Create Cabinet
         Enterprise.createEnterpriseFn(
          enterpriseData,
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while creating enterprise."
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Enterprise created successfully',
                data: successData
              };
              response.send(result);
              response.end;
            }
            else{
              result = {
                status: false,
                error: 'Oops! Something went wrong while creating enterprise'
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

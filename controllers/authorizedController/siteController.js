const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Site = require('../../functions/Site');
let verifyToken = require('../../middleware/verifyToken');



            
  router.post('/retrieve', verifyToken,
   function(req, response) {
      Site.retrieveSiteFn(
        {},
        function(err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while fetching cabinet data."
            });
          } else if(successData) {
            result = {
              status: true,
              message: 'Site data Found',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else{
            result = {
              status: false,
              error: 'Site data not found',
            };
            response.send(result);
            response.end;
          }
       });
                }
              );


router.post('/update', verifyToken,
  function(req, response) {
   
        if(req.body.siteName && 
          req.body.street &&
          req.body.city &&
          req.body.district &&
          req.body.state &&
          req.body.pinCode &&
          req.body.contactNumber
          //req.body.registerationNumber
         

          )
        {
siteData={
          siteName: req.body.siteName,
          street: req.body.street,
          city: req.body.city,
          district: req.body.district,
          state: req.body.state,
          pinCode: req.body.pinCode,
          contactNumber: req.body.contactNumber,
          registrationNumber: req.body.registerationNumber,
         
}
       if(req.body.siteId)
       {
         
         // Update Cabinet
         Site.updateSiteFn(
          siteData,
          {id: req.body.siteId},
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while updating site data"
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Site Updated successfully',
                data: successData
              };
              response.send(result);
              response.end;
            }
            else{
              result = {
                status: false,
               error: 'Oops! Something went wrong while updating site data'
              };
              response.send(result);
              response.end;
            }
          }
        );
       }
       else{
         // Create Cabinet
         Site.createSiteFn(
          siteData,
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while creating site."
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Site created successfully',
                data: successData
              };
              response.send(result);
              response.end;
            }
            else{
              result = {
                status: false,
                error: 'Oops! Something went wrong while creating site'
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

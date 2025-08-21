const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const Key = require('../../functions/Key');
const Sequelize = require('sequelize');
const { DATE } = require('sequelize');
let verifyToken = require('../../middleware/verifyToken');


router.post('/create',
verifyToken,
  function(req, response) {
  
      if(req.body.keyName &&
        req.body.description &&
        req.body.color &&
        req.body.keyAtDoor &&
        req.body.keyPosition &&
        req.body.keyStrip)
      {
      queryData={
        keyName: req.body.keyName,
        description: req.body.description,
        color: req.body.color,
        keyLocation: "D"+req.body.keyAtDoor+"-S"+req.body.keyStrip+"-P"+req.body.keyPosition,
        keyAtDoor: req.body.keyAtDoor,
        keyStrip: req.body.keyStrip,
        keyPosition: req.body.keyPosition,
        keyStatus: 1,
        cabinetId: req.body.cabinetId,
        current_pos_door_id: req.body.keyAtDoor,
        current_pos_strip_id: req.body.keyStrip,
        current_pos_slot_no: req.body.keyPosition,
        peg_id: req.body.peg_id
      }
      console.log("Called Key API===>>>", queryData);
        Key.createKeyFn(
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
                message: 'Key created successfully',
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
//verifyToken,
  function(req, response) {
  
    console.log("Key List API called")
    
    Key.listKeyFn(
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
            message: 'Key data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else{
          result = {
            status: false,
            error: 'Key data not found',
          };
          response.send(result);
          response.end;
        }
      });
}
);

/* router.post('/list_status',
function(req, response) {
  
    console.log("Key List Status API called")
  
    Key.listKeyStatusFn(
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
            message: 'Key data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else{
          result = {
            status: false,
            error: 'Key data not found',
          };
          response.send(result);
          response.end;
        }
    });
  }
); */

router.post('/retrieve', verifyToken,
function(req, response) {
    if(req.body.keyId)
    {
    console.log("Key retrieve API called")
    Key.retrieveKeyFn(
      {id: req.body.keyId},
      function(err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching key data."
          });
        } else if(successData) {
          result = {
            status: true,
            message: 'Key data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else{
          result = {
            status: false,
            error: 'Key data not found',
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

      if(req.body.keyName &&
        req.body.description &&
        req.body.color &&
        req.body.keyAtDoor &&
        req.body.keyPosition &&
        req.body.keyStrip &&
        req.body.keyId
        )
      {
      queryData={
        keyName: req.body.keyName,
        description: req.body.description,
        color: req.body.color,
        keyLocation: "D"+req.body.keyAtDoor+"-S"+req.body.keyStrip+"-P"+req.body.keyPosition,
        keyAtDoor: req.body.keyAtDoor,
        keyStrip: req.body.keyStrip,
        keyPosition: req.body.keyPosition,
        current_pos_door_id: req.body.keyAtDoor,
        current_pos_strip_id: req.body.keyStrip,
        current_pos_slot_no: req.body.keyPosition,
        peg_id: req.body.peg_id
      }
        Key.updateKeyFn(
          queryData,
          {id: req.body.keyId},
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while creating key."
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Key updated successfully',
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
    if(req.body.keyId)
    {
  console.log("Key retrieve API called")
  Key.deleteKeyFn(
    {id: req.body.keyId},
    function(err, successData) {
      if (err) {
        response.status(500).send({
          error:
            err.message || "Some error occurred while fetching key data."
        });
      } else if(successData) {
        result = {
          status: true,
          message: 'Key deleted successfully',
          data: successData
        };
        response.send(result);
        response.end;
      }
      else{
        result = {
          status: false,
          error: 'Key data not found'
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

router.post('/retrievePeg',
function(req, response) {
    
    console.log("KeyPeg retrieve API called")
    Key.retrieveKeyPegFn(
      { 
      keyslot_no: req.body.keyslot_no,
      keylist_no: req.body.keylist_no
      //  [Sequelize.Op.and]:[{keylist_no: req.body.keylist_no}, {keyslot_no: req.body.keyslot_no}]
      },

      function(err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching key data."
          });
        } else if(successData) {
          result = {
            status: true,
            message: 'KeyPeg data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else{
          result = {
            status: false,
            error: 'KeyPeg data not found',
          };
          response.send(result);
          response.end;
        }
    });
}
);

router.post('/eDoorOpen',
// verifyToken,
function(req, response) {

      if(req.body.emergency_status)
      {
      queryData={
        emergency_status: 1,
      }
        Key.openEmDoorFn(
          queryData,
          {id: 1},
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while creating key."
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Door Status updated successfully',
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

router.post('/eDoorClose',
function(req, response) {

      if(req.body.emergency_status)
      {
      queryData={
        emergency_status: 0
      }
        Key.closeEmDoorFn(
          queryData,
          {id: 1},
          function(err, successData) {
            if (err) {
              response.status(500).send({
                error:
                  err.message || "Some error occurred while creating key."
              });
            } else if(successData) {
              result = {
                status: true,
                message: 'Door Status updated successfully',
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

module.exports = router;

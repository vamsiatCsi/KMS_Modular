const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const EventLogs = require('../../functions/EventLog');
const Sequelize = require('sequelize');
const moment = require('moment');
const { Op } = require("sequelize");


router.post('/create',
  // verifyToken,
  function (req, response) {

    if (req.body.userId && req.body.eventId && req.body.login
    ) {
      queryData = {
        transactionNo: req.body.transactionNo,
        userId: req.body.userId,
        keyId: req.body.keyId,
        activityId: req.body.activityId,
        eventId: req.body.eventId,
        login: req.body.login,
        acknowledgeStatus: 'No'
      }
      EventLogs.createEventLogsFn(
        queryData,
        function (err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while creating Event Logs."
            });
          } else if (successData) {
            result = {
              status: true,
              message: 'Event Logs created successfully',
              data: successData
            };
            response.send(result);
            response.end;
          }
          else {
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
    else {
      var unformedRequest = Response.noProperFormatRequest;
      response.send(unformedRequest);
      response.end;
    }
  });

router.post('/list',
  function (req, response) {

    // console.log("Key List API called")


    if (req.body.toDate && req.body.fromDate) {
      var fromDate = new Date(req.body.fromDate);
      var toDate = new Date(req.body.toDate)
      var dataQry = {
        /* createdAt: {
          $lt: new Date('2021-07-16'),
          $gt: new Date(new Date('2021-07-14') - 24 * 60 * 60 * 1000)
        } */
      }
    }
    else {
      //dataQry = {event_type: 2};
      var dataQry = {};
    }


    //console.log("---------------------------------------------------", dataQry)

    EventLogs.listEventLogsFn(
      dataQry,
      function (err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching Event Logs."
          });
        } else if (successData) {
          result = {
            status: true,
            message: 'Event Logs data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else {
          result = {
            status: false,
            error: 'Events Logs data not found',
          };
          response.send(result);
          response.end;
        }
      });
  }
);

router.post('/listlog',
  function (req, response) {

    // console.log("Key List API called")


    if (req.body.toDate && req.body.fromDate) {
      var fromDate = new Date(req.body.fromDate);
      var toDate = new Date(req.body.toDate)
      var dataQry = {
        /* createdAt: {
          $lt: new Date('2021-07-16'),
          $gt: new Date(new Date('2021-07-14') - 24 * 60 * 60 * 1000)
        } */
      }
    }
    else {
      var dataQry = {};
    }


    console.log("---------------------------------------------------", dataQry)

    EventLogs.listEventLogsFn(
      dataQry,
      function (err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching Event Logs."
          });
        } else if (successData) {
          result = {
            status: true,
            message: 'Event Logs data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else {
          result = {
            status: false,
            error: 'Events Logs data not found',
          };
          response.send(result);
          response.end;
        }
      });
  }
);

router.post('/topUsers',
  function (req, response) {

    // console.log("Key List API called")
    EventLogs.topUsersFn(
      {
        userId: { [Op.not]: 0 },
        timeStamp: { [Sequelize.Op.gte]: moment().subtract(7, 'days').toDate() }
      },
      function (err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching Event Logs."
          });
        } else if (successData) {
          result = {
            status: true,
            message: 'Top Users Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else {
          result = {
            status: false,
            error: 'Top Users data not found',
          };
          response.send(result);
          response.end;
        }
      });
  }
);




router.post('/topKeys',
  function (req, response) {

    // console.log("Key List API called")
    EventLogs.topKeysFn(
      {
        keyId: { [Sequelize.Op.not]: null },
        timeStamp: { [Sequelize.Op.gte]: moment().subtract(7, 'days').toDate()
        }
      },
      function (err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching Event Logs."
          });
        } else if (successData) {
          result = {
            status: true,
            message: 'Top Keys data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else {
          result = {
            status: false,
            error: 'Top Keys data not found',
          };
          response.send(result);
          response.end;
        }
      });
  }
);

router.post('/acknowledge',
  // verifyToken,
  function (req, response) {

    if (req.body.id
    ) {
      queryData = {
        acknowledgeStatus: '1',
        acknowledgeAt: new Date()
      }
      EventLogs.updateFn(
        queryData,
        { id: req.body.id },
        function (err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message || "Some error occurred while creating key."
            });
          } else if (successData) {
            ////
            EventLogs.listEventLogsFn(
              dataQry,
              function (err, successData) {
                if (err) {
                  response.status(500).send({
                    error:
                      err.message || "Some error occurred while fetching Event Logs."
                  });
                } else if (successData) {
                  result = {
                    status: true,
                    message: 'Event Logs data Found',
                    data: successData
                  };
                  //response.send(result);
                  //response.end;
                }
                else {
                  result = {
                    status: false,
                    error: 'Events Logs data not found',
                  };
                  //response.send(result);
                  //response.end;
                }
              });

            ////
            result = {
              status: true,
              message: 'Acknowledge successfully',
              data: [successData]
            };
            response.send(result);
            response.end;
          }
          else {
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
    else {
      var unformedRequest = Response.noProperFormatRequest;
      response.send(unformedRequest);
      response.end;
    }
  });

router.post('/ackCount',
  function (req, response) {
    // console.log("Key List API called")
    EventLogs.ackCountFn(
      { userId: { [Sequelize.Op.not]: null } },
      function (err, successData) {
        if (err) {
          response.status(500).send({
            error:
              err.message || "Some error occurred while fetching Event Logs."
          });
        } else if (successData) {
          result = {
            status: true,
            message: 'Unacknowledge data Found',
            data: successData
          };
          response.send(result);
          response.end;
        }
        else {
          result = {
            status: false,
            error: 'Unacknowledge data not found',
          };
          response.send(result);
          response.end;
        }
      });
  }
);



module.exports = router;

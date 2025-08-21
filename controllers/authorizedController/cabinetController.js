const express = require("express");
const router = express.Router();
const Response = require("../../functions/Response");
const Cabinet = require("../../functions/Cabinet");
let verifyToken = require("../../middleware/verifyToken");
const { spawn } = require("child_process");
//const ip_change = require('../../ip_change.py')

router.post("/retrieve", function (req, response) {
  // var cabinetDataQry = {
  //   id: req.body.cabinetId
  //   };
  // if(req.body.cabinetId)
  // {
  console.log("Cabinet retrieve API called");
  Cabinet.retrieveCabinetFn({}, function (err, successData) {
    if (err) {
      response.status(500).send({
        error:
          err.message || "Some error occurred while fetching cabinet data.",
      });
    } else if (successData) {
      result = {
        status: true,
        message: "Cabinet data Found",
        data: successData,
      };
      response.send(result);
      response.end;
    } else {
      result = {
        status: false,
        error: "Cabinet data not found",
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
});

router.post("/update", verifyToken, function (req, response) {
  if (
    req.body.roName &&
    req.body.doors &&
    req.body.strips &&
    req.body.location &&
    //req.body.timeoutForDoor &&
    //req.body.timeoutForBattery &&
    req.body.ipAddress &&
    req.body.subnetMask &&
    req.body.gateway &&
    req.body.primaryDNS &&
    req.body.siteId &&
    req.body.siteName
  ) {
    cabinetData = {
      cabinetName: req.body.roName,
      doors: req.body.doors,
      strips: req.body.strips,
      location: req.body.location,
      //timeoutForDoor: req.body.timeoutForDoor,
      //timeoutForBattery: req.body.timeoutForBattery,
      ipAddress: req.body.ipAddress,
      subnetMask: req.body.subnetMask,
      gateway: req.body.gateway,
      primaryDNS: req.body.primaryDNS,
      secondaryDNS: req.body.secondaryDNS,
      siteId: req.body.siteId,
      siteName: req.body.siteName,
    };
    if (req.body.cabinetId) {
      // Update Cabinet
      Cabinet.updateCabinetFn(
        cabinetData,
        { id: req.body.cabinetId },
        function (err, successData) {
          if (err) {
            response.status(500).send({
              error:
                err.message ||
                "Some error occurred while updating cabinet data",
            });
          } else if (successData) {
            result = {
              status: true,
              message: "Cabinet Updated successfully",
              data: successData,
            };
            response.send(result);
            response.end;
          } else {
            result = {
              status: false,
              error: "Oops! Something went wrong while updating cabinet data",
            };
            response.send(result);
            response.end;
          }
        }
      );
    } else {
      // Create Cabinet
      Cabinet.createCabinetFn(cabinetData, function (err, successData) {
        if (err) {
          response.status(500).send({
            error: err.message || "Some error occurred while creating cabinet.",
          });
        } else if (successData) {
          result = {
            status: true,
            message: "Cabinet created successfully",
            data: successData,
          };
          response.send(result);
          response.end;
        } else {
          result = {
            status: false,
            error: "Oops! Something went wrong while creating cabinet",
          };
          response.send(result);
          response.end;
        }
      });
    }
  } else {
    var unformedRequest = Response.noProperFormatRequest;
    response.send(unformedRequest);
    response.end;
  }

  setTimeout(() => {
    var dataToSend;
    // spawn new child process to call the python script
    const python = spawn("/usr/bin/python3", [
      "/home/ams-core/ip_change.py",
      req.body.ipAddress,
      req.body.subnetMask,
      req.body.gateway,
    ]);
    // collect data from script
    //python.stdout.on("data", function (data) {
    // console.log("Pipe data from python script ...");
    //  dataToSend = data.toString();
    //});
    // in close event we are sure that stream from child process is closed
    //python.on("close", (code) => {
    //  console.log(`child process close all stdio with code ${code}`);
    //  console.log("dataToSend", dataToSend);
    //	send data to browser
    //	response.send(dataToSend)
    //});
  }, 5000);
});
module.exports = router;

const express = require('express');
const router = express.Router();
const Response = require('../../functions/Response');
const UserService = require('../../functions/User');
const config = require('../../config/default.json');
const jwt = require('jsonwebtoken');


// API for user Login
router.post('/login',
//verifyToken,
 function(req, response) {
  console.log("Login API Called");
  if(req.body.password)
  {
    var userDataQry = {
      pinCode: req.body.password
      };
      console.log("Login Query==>>", userDataQry);
      UserService.retrieveUserFn(
                userDataQry,
                 function(err, successData) {
                   if (err) {
                    response.status(500).send({
                      error:
                        err.message || "Some error occurred while login"
                    });
                   }
                   else if(successData)
                   {
                    
                  if(successData.dataValues.isActive === '1')
                  {
                    console.log("Login Success");

                    let token = jwt.sign({successData}, global.tokenConfig.secretKey, {
                      algorithm: global.tokenConfig.algorithm,
                      expiresIn: '5 days'
                      });
                    result = {
                      status: true,
                      message: 'Login Successfully',
                      data: successData,
                      token: token
                    };
                    response.send(result);
                    response.end;

                    /* result = {
                      status: true,
                      message: 'Login Successfull',
                      data: successData
                    };

                    const payload = {
                      user: {
                      id: successData.dataValues.id
                      }
                  };
                    const token = jwt.sign(payload, 
                      "jwtSecret", 
                      {expiresIn: '5 days'
                      },
                      (err, token) => {
                        if (err) throw err;
                        response.send({ result, auth: true,token: token });
                      }
                    )
                    
                    response.send(result);
                    response.end; */
                    
                  }
                  else{
                    result = {
                      status: false,
                      error: 'User Disabled. Kindly contact to admin'
                    };
                    response.send(result);
                    response.end;
                  }
                   
                   }
                   else{
                    result = {
                      status: false,
                      error: 'No Data Found'
                    };
                    response.send(result);
                    response.end;
                 }
                })
}
  else
  {
    var unformedRequest = Response.noProperFormatRequest;
    response.send(unformedRequest);
    response.end;
  }
});





module.exports = router;
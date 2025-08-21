"use strict";
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
process.env.NODE_CONFIG_DIR = '/home/ams-core/config'
var config = require('config');
var cors = require('cors');
//const User = require('./functions/User');
//const Role = require('./functions/Role');
const sequelize = require('/home/ams-core/config/database');
const defaultTablesFn = require('/home/ams-core/functions/defaultTables')
const sqlite3 = require('sqlite3').verbose(); // Add SQLite dependency

// Function to perform data purging
const purgeOldData = async () => {
  try {
    // Calculate the date 90 days ago
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 30);

    // Connect to the SQLite database
    const db = new sqlite3.Database('csiams.dev.sqlite');

    // Perform data purging query for the access_log table
    const purgeQueryAccessLogs = `DELETE FROM access_log WHERE signInTime < ?`;

    await new Promise((resolve, reject) => {
      db.run(purgeQueryAccessLogs, [ninetyDaysAgo.toISOString()], function (err) {
        if (err) {
          reject(err);
        } else {
          console.log(`Purged ${this.changes} records from access_log older than 90 days.`);
          resolve();
        }
      });
    });

    // Perform data purging query for the eventlogs table
    const purgeQueryEventLogs = `DELETE FROM eventlogs WHERE timeStamp < ?`;

    await new Promise((resolve, reject) => {
      db.run(purgeQueryEventLogs, [ninetyDaysAgo.toISOString()], function (err) {
        if (err) {
          reject(err);
        } else {
          console.log(`Purged ${this.changes} records from eventlogs older than 90 days.`);
          resolve();
        }
      });
    });

    // Close the database connection
    db.close();
  } catch (error) {
    console.error('Error purging data:', error.message);
  }
};

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Call the data purging function initially
purgeOldData();

// Set interval to call the data purging function every 24 hours
const purgeInterval = 1 * 60 * 60 * 1000; // 24 hours in milliseconds
//const purgeInterval = 1 * 60 * 1000; // 1 minute in milliseconds
setInterval(() => {
  purgeOldData();
}, purgeInterval);

sequelize.sync({ 
//  force: true
 }).then(()=> {
  // Function Call
  defaultTablesFn.defaultTablesFn();
}
 );

 global.tokenConfig = require('/home/ams-core/config/tokenConfig');

app.use(bodyParser.json({ limit: '5mb' }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
//app.use(cors({origin: ['http://157.230.47.85'], credentials: true }));
//app.use(cors({origin: ['http://localhost:3000', 'http://10.42.0.185', 'http://192.168.0.2','http://192.168.1.10'], credentials: true }));
//app.use(cors());
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, x-access-token");
  next();
});
app.use(express.static(__dirname + '/'));
const signInController = require('/home/ams-core/controllers/unauthorizedController/signInController');
const userController = require('/home/ams-core/controllers/authorizedController/userController');
const cabinetController = require('/home/ams-core/controllers/authorizedController/cabinetController');
const enterpriseController = require('/home/ams-core/controllers/authorizedController/enterpriseController');
const keyController = require('/home/ams-core/controllers/authorizedController/keyController');
const siteController = require('/home/ams-core/controllers/authorizedController/siteController');
const roleController = require('/home/ams-core/controllers/authorizedController/roleController');
const activityController = require('/home/ams-core/controllers/authorizedController/activityController');
const eventController = require('/home/ams-core/controllers/authorizedController/eventController');
const exceptionController = require('/home/ams-core/controllers/authorizedController/exceptionController');
const smtpController = require('/home/ams-core/controllers/authorizedController/smtpController');
const notificationController = require('/home/ams-core/controllers/authorizedController/notificationController');
const eventLogController = require('/home/ams-core/controllers/authorizedController/eventLogController');


app.use('/userController', userController);
app.use('/signInController', signInController);
app.use('/cabinetController', cabinetController);
app.use('/enterpriseController', enterpriseController);
app.use('/keyController', keyController);
app.use('/siteController', siteController);
app.use('/roleController', roleController);
app.use('/activityController', activityController);
app.use('/eventController', eventController);
app.use('/exceptionController', exceptionController);
app.use('/smtpController', smtpController);
app.use('/notificationController', notificationController);
app.use('/eventLogController', eventLogController)

config = config.get('app');
app.listen(config.port, function() {
  console.log('Listening for request Port:', config.port);
});

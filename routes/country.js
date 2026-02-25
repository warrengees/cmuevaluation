var express = require('express');
//var router = express.Router();
//var express = require('express');
var router = express.Router();
//var multer = require('multer')
var object_controller = require('../controllers/countryController');
var apiKeyMiddleware = require("../config/middleware/apiKeyMiddleware");
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/getallcountries',object_controller.getAllCountries);
router.get('/getcountyname/:name',object_controller.getCountyByName);
module.exports = router;

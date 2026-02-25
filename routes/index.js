var express = require('express');
var router = express.Router();
var object_controller = require('../controllers/indexController');

router.get('/',object_controller.getAllCountries);
module.exports = router;

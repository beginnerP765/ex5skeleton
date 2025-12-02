const express = require('express');
const router = express.Router();
const {
  index
} = require('../controller/indexController');

router.get('/', function(req, res, next) {
  index(req, res);
});

module.exports = router;
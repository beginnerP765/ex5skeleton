const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const indexRouter = require('./routes/index'); 

const app = express();

app.locals.viewhelper = require('./helpers/viewhelper');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json()); 
app.use(express.urlencoded({ extended: false })); 
app.use(cookieParser()); 
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/', indexRouter); 

app.use(function(req, res, next) {
  next(createError(404));
});

app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);

  if (res.statusCode === 404) {
    res.render('error/404');
  } else if (res.statusCode === 500) {
    res.render('error/500');
  } else if (app.get('env') === 'development') {
    res.render('error/500');
  } else {
    res.render('error/500');
  }
});

module.exports = app;
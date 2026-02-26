require('dotenv').config();
var debug = require('debug')('my express app');
var createError = require('http-errors');
var passport = require('passport');
var express = require('express');
const flash = require('connect-flash');
var path = require('path');
var helmet = require("helmet");
var cors = require('cors');
var cookieParser = require('cookie-parser');
var myLogging = require('./custom_modules/cusLog');

var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var countryRouter = require('./routes/country');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(helmet());
app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(flash());
var session = require('express-session');
app.use(session({
    secret: 'UMU evaluation ',
    name: 'CMU cookie',
    // store: new redisStore({ host: 'localhost', port: 6379, client: client,ttl : 260}),
    proxy: true,
    resave: true,
    cookie: { maxAge: 8 * 60 * 60 * 1000 }, // 8 hours
    saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());

app.use(function(req, res, next) {
  var msgs = req.flash() || [];
  res.locals.messages = msgs;
  res.locals.hasMessages = !! msgs.length;
  req.session.messages = [];
  next();
});
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https://flagcdn.com"],
    },
  })
);
app.use('/chartjs', express.static(
  path.join(__dirname, 'node_modules/chart.js/dist')
));


app.use('/jquery', express.static(path.join(__dirname, 'node_modules', 'jquery', 'dist')));
app.use('/jquery-validation', express.static(path.join(__dirname, 'node_modules', 'jquery-validation', 'dist')));
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules', 'bootstrap', 'dist')));
app.use(express.static(path.join(__dirname, 'public')));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/country', countryRouter);
//app.use(apiKeyMiddleware);
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
    res.set('Cache-Control','no-store');
    next();
});
// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  // render the error page
  res.status(err.status || 500);
  res.render('error');
});
// production error handler
// no stacktraces leaked to user
app.use(function (err, req, res, next) {
    res.status(err.status || 500);
    res.render('error', {
        message: err.message,
        error: {}
    });
});

var _port = process.env.PORT || 9000;
app.set('port', _port);



//to start server run node app
var server = app.listen(app.get('port'), function () {
    debug('Express server listening on port ' + server.address().port);
    myLogging.info(`PORT ${_port} `);
});

module.exports = app;
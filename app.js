var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const session = require("express-session");
const MongoStore = require("connect-mongo");
const dotenv = require('dotenv');

dotenv.config({path: path.join(__dirname,'config','config.env')});
require('./config/db');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var commonRouter = require('./routes/api/common');
var productCategoryRouter = require('./routes/api/productCategory');
var productRouter = require('./routes/api/product');
var orderRouter = require('./routes/api/order');

var app = express();
app.use(session({
  secret:'mysecret',
  resave:false,
  saveUninitialized:false,
  // cookie:{maxAge: 60000},
  store:MongoStore.create({mongoUrl:process.env.DB_URL})
}));
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/',commonRouter);
app.use('/productCategory',productCategoryRouter);
app.use('/product',productRouter);
app.use('/index', indexRouter);
app.use('/users', usersRouter);
app.use('/order', orderRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

module.exports = app;

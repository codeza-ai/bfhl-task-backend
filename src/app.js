const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const bfhlRouter = require('./routes/bfhl.routes');
const { notFound, errorHandler } = require('./middlewares/error');


const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


app.use('/bfhl', bfhlRouter);


app.use(notFound);
app.use(errorHandler);


module.exports = app;
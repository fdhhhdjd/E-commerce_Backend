//* LIB
const compression = require('compression');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const express = require('express');
const { default: helmet } = require('helmet');
const morgan = require('morgan');

const app = express();
require('dotenv').config();

//* IMPORT
const {
    app: { morgan: morganConfig, node },
} = require('./common/configs/app.config');
const { NODE_ENV, ENABLE_IP, LIMIT } = require('./common/constants');
const { StatusCodes, ReasonPhrases } = require('./common/utils/httpStatusCode');

app.use(morgan(morganConfig));
app.enable(ENABLE_IP);
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(
    express.json({
        limit: LIMIT._5_MB,
    }),
);
app.use(cookieParser());
app.use(express.json());
app.use(
    express.urlencoded({
        extended: true,
    }),
);

//* V1
app.use('/api', require('./app/v1/routes'));

//* Error
app.use(require('./app/v1/routes/error'));

app.use((error, _, res, __) => {
    const statusCode = error.status || StatusCodes.INTERNAL_SERVER_ERROR;
    const message = error.message || ReasonPhrases.INTERNAL_SERVER_ERROR;

    const response = {
        message,
        status: statusCode,
    };

    const checkNodeApp = node === NODE_ENV.DEV;
    if (checkNodeApp) {
        Object.assign(response, { stack: error.stack });
    }

    return res.status(statusCode).json(response);
});

module.exports = app;

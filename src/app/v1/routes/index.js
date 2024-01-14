'use strict';

//* LIB
const express = require('express');

//* IMPORT
const { StatusCodes, ReasonPhrases } = require('../../../common/utils/httpStatusCode');
const { redisMasterInstance } = require('../../../dbs');

const router = express.Router();

// Todo: 1. Todo
router.use('/v1/todo', require('./todo'));

router.get('/v1', async (_, res, __) => {
    const dataTestRedis = await redisMasterInstance.get('tai');
    const healthCheck = {
        uptime: process.uptime(),
        message: dataTestRedis || ReasonPhrases.OK,
        timestamp: Date.now(),
    };
    return res.status(StatusCodes.OK).json(healthCheck);
});

module.exports = router;

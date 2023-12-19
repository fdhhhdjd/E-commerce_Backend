//* LIB
const express = require('express');
const router = express.Router();

//* IMPORT
const { ReasonPhrases, StatusCodes } = require('../../../../common/utils/httpStatusCode');

router.use((_, __, next) => {
    const error = new Error(ReasonPhrases.NOT_FOUND);
    error.status = StatusCodes.NOT_FOUND;
    next(error);
});

module.exports = router;

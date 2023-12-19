'use strict';

//* LIBRARY
const express = require('express');
const router = express.Router();

//* IMPORT
const { asyncHandler } = require('../../../../common/helpers/asyncHandler');
const TodoControllers = require('../../controllers/todo.controller');

router.get('/get/all', asyncHandler(TodoControllers.getAll));

router.get('/get/:id', asyncHandler(TodoControllers.getDetailId));

router.post('/create', asyncHandler(TodoControllers.create));

router.patch('/update', asyncHandler(TodoControllers.update));

router.delete('/delete/:id', asyncHandler(TodoControllers.delete));

module.exports = router;

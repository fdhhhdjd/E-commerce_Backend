'use strict';

//* LIB
const express = require('express');
const router = express.Router();

//* IMPORT
const { asyncHandler } = require('../../../../common/helpers/asyncHandler');
const TodoControllers = require('../../controllers/todo.controller');

// Todo 1. Get all
router.get('/get/all', asyncHandler(TodoControllers.getAll));

// Todo 2. Get detail
router.get('/get/:id', asyncHandler(TodoControllers.getDetailId));

// Todo 3. Create
router.post('/create', asyncHandler(TodoControllers.create));

// Todo 4. Update
router.patch('/update', asyncHandler(TodoControllers.update));

// Todo 5. Delete
router.delete('/delete/:id', asyncHandler(TodoControllers.delete));

module.exports = router;

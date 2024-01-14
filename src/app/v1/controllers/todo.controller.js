'use strict';

//* IMPORT
const { SuccessResponse, Created } = require('../../../cores/success.response');
const TodoService = require('../services/todo.service');

class TodoControllers {
    async getAll(req, res, __) {
        new SuccessResponse({
            message: 'Get all todo success.',
            metadata: await TodoService.getAll(req.body),
        }).send(res);
    }

    async getDetailId(req, res, __) {
        const todoId = req.params.id;
        new SuccessResponse({
            message: 'Get detail todo success.',
            metadata: await TodoService.getDetailId({ todoId }),
        }).send(res);
    }

    async create(req, res, __) {
        new Created({
            message: 'Create todo success.',
            metadata: await TodoService.create(req.body),
        }).send(res);
    }

    async update(req, res, __) {
        new SuccessResponse({
            message: 'Update todo success',
            metadata: await TodoService.update(req.body),
        }).send(res);
    }

    async delete(req, res, __) {
        const todoId = req.params.id;

        new SuccessResponse({
            message: 'Delete todo success.',
            metadata: await TodoService.delete({ todoId }),
        }).send(res);
    }
}

module.exports = new TodoControllers();

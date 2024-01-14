'use strict';

//* IMPORT
const { RDInputBuilder, CUInputBuilder } = require('../../../common/helpers/validate/todo.validate');

class TodoService {
    static async getAll() {
        const todoDummy = {
            id: '123',
            text: 'I am Tai',
        };

        return todoDummy;
    }

    static async getDetailId({ todoId }) {
        RDInputBuilder.setId(todoId).build();
        return todoId;
    }

    static async create({ text }) {
        const todoId = 1;
        CUInputBuilder.setId(todoId).setText(text).build();

        const resultCreateTodo = {
            id: todoId,
            text,
        };

        return resultCreateTodo;
    }

    static async update({ text }) {
        const todoId = 1;
        CUInputBuilder.setId(todoId).setText(text).build();
        const resultUpdateTodo = {
            id: todoId,
            text,
        };

        return resultUpdateTodo;
    }

    static async delete({ todoId }) {
        RDInputBuilder.setId(todoId).build();
        return todoId;
    }
}

module.exports = TodoService;

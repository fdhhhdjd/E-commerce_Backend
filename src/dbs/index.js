//* LIB
const IORedis = require('ioredis');

//* IMPORT

const configsRedis = require('../common/configs/redis.config');
const { TYPE_DATABASE } = require('../common/constants');

const {
    cache: { redisMaster },
} = configsRedis;

class Database {
    constructor() {
        this.redisMain = null;
    }

    static getInstance() {
        if (!Database.instance) {
            Database.instance = new Database();
        }

        return Database.instance;
    }

    async connect(type) {
        switch (type) {
            case TYPE_DATABASE.REDIS_MASTER:
                // Redis connection logic goes here
                this.redisMain = new IORedis.Redis(redisMaster);

                // Test Redis master connection
                await this.testConnection(this.redisMain);

                break;
            default:
                throw new Error('Unsupported database type');
        }
    }

    async testConnection(redisInstance) {
        try {
            await redisInstance.ping();
            console.info('CONNECTED TO REDIS MASTER SUCCESS !!');
        } catch (error) {
            console.error('Failed to connect to Redis', error);
            throw error;
        }
    }

    getRedisInstance(type) {
        switch (type) {
            // Todo: 1. Redis master
            case TYPE_DATABASE.REDIS_MASTER:
                if (!this.redisMain) {
                    instanceDatabase.connect(TYPE_DATABASE.REDIS_MASTER);
                }
                return this.redisMain;

            default:
                throw new Error('Unsupported database type');
        }
    }
}

const instanceDatabase = Database.getInstance();

//* 1. Redis
const redisMasterInstance = instanceDatabase.getRedisInstance(TYPE_DATABASE.REDIS_MASTER);

module.exports = { redisMasterInstance };

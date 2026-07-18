import { createClient } from 'redis';
import dotenv from 'dotenv';



dotenv.config({
    path: '../.env'
})



export const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://127.0.0.1:6379'
});


redisClient.on('error', (error) => console.log('error occur in connecting with redis', error.message));
redisClient.on('connect', () => console.log('succesfully connected  with redis'));

export const connectRedis = async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
};






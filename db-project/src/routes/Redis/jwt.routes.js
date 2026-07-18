import { error } from "node:console";
import jwt from 'jsonwebtoken';
import { redisClient } from "../../Redis.database.js"
const logout = async (req, res, next) => {

    try {


        //extract authorization token from header 
        const authoHeader = req.headers.authorization;

        if (!authoHeader || !authoHeader.startsWith('Bearer ')) {
            return res.status(404).json({
                error: 'token does not found'
            })
        };

        //to get the clean data 
        const token = authoHeader.split(' ')[1];
        //decode the token to extract expiration time (in second)

        const decoded = jwt.decode(token);

        if (decoded && decoded.exp) {

            const nowInSecond = Math.floor(Date.now() / 1000);
            const remainingTimeSec = decoded.exp - nowInSecond;

            if (remainingTimeSec) {
                const blackListKey = `blacklist:${token}`;

                // sore the key in redis

                await redisClient.set(blackListKey, 'revoked');
                // set TTL exactly to its remaining lifespan

                await redisClient.expire(blackListKey, remainingTimeSec);

            }


        }

        return res.status(200).json({
            status: 200,
            message: 'logout succesfully'
        })

    } catch (error) {

        console.error('logout system error', error.message);
        next(error);
    }

}



const isAutho = async (req, res, next) => {

    try {

        const authoHeader = req.headers.authorization;

        if (!authoHeader || !authoHeader.startsWith('Bearer ')) {
            return res.status(404).json({
                message: 'token does not found'
            })
        }
        const token = authoHeader.split(' ')[1];


        const blackListKey = `blacklist:${token}`;
        const isBlackListed = await redisClient.get(blackListKey);

        if (isBlackListed) {
            return res.status(200).json({
                error: 'unauthorized',
                message: 'this session has been revoked(logged out).please login again.'
            })
        }

        const verified = jwt.verify(token, process.env.JWT_SECRET);

        req.user = verified;

        next();

    } catch (error) {

        console.error('autho guard failure', error.message);
        return res.status(401).json({
            error: 'unauthorized', message: 'invalid or expired token signature'
        })
    }


}
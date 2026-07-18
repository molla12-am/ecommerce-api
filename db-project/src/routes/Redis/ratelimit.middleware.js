import { error } from 'node:console';
import { redisClient } from '../../Redis.database.js';

const rateLimiter = async (req, res, next) => {

    //identify users uniquely via their Ip adress
    const clientIp = req.ip;
    const rateLimitKey = `user:rateLimit:${clientIp}`;

    //define our sliding window metrics configuration block

    const now = Date.now();
    const windowStart = 6000;//60 seconds;
    const windowSizeMs = now - windowStart;
    const maxRequests = 4;

    try {

        //initialize redis  atomic transaction pipline

        const pipline = redisClient.multi();
        // remove the old time stamps 

        pipline.zRemRangeByScore(rateLimitKey, 0, windowSizeMs);

        // fetch the total count of logs remaining inside the sliding time frame request

        pipline.zCard(rateLimitKey);

        // execute the first two command before writting new logs to see current status

        const [removedCount, currentRequestCount] = await pipline.exec();

        // evaluate the traffic thershold 

        if (currentRequestCount >= maxRequests) {
            return res.status(400).json({
                error: 'too many attempt',
                message: 'please try again'
            });
        }

        //  if the request  is lower than 10

        const writePipeline = redisClient.multi();
        writePipeline.zAdd(rateLimitKey, { score: now, value: now.toString() });

        writePipeline.expire(rateLimitKey, 65)// give slightly more than 60 sec so it does not delete prematurly;

        await writePipeline.exec();

        next();

    } catch (error) {

        console.error('rate limit failed', error.message);
        next(error);
    }
}

export default rateLimiter;
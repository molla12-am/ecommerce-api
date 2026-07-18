import Router from 'express';
import { redisClient } from '../../Redis.database.js';
import product from '../../Schema/product.schema.js';
import rateLimiter from './ratelimit.middleware.js';

const cachedProductRouter = Router();

cachedProductRouter.get('/:itemId', rateLimiter, async (req, res, next) => {

    const { itemId } = req.params;

    const cachedKey = `product:${itemId}`;


    try {

        const cachedData = await redisClient.get(cachedKey);

        if (cachedData) {
            return res.status(200).json({
                source: 'cache',
                data: JSON.parse(cachedData)
            });
        }

        console.log('cache miss:feching data from mongodb disk');

        const Product = await product.findOne({ itemId });

        if (!Product) {
            return res.status(404).json({ mesagge: 'data isnotfound' });
        }


        await redisClient.set(cachedKey, JSON.stringify(Product), { EX: 3000 });


        return res.status(200).json({
            source: "database",
            data: Product
        })

    } catch (error) {

        console.error(' redis  encountered error', error.mesagge);

        try {
            const Product = await product.findOne({ itemId });
            return res.status(200).json({
                source: 'db',
                data: Product
            })
        } catch (dberror) {
            next(dberror);
        }

    }

});



cachedProductRouter.put('/:itemId', async (req, res, next) => {

    const { itemId } = req.params;

    const cachedKey = `product:${itemId}`;

    try {

        //update the database
        const updatedProduct = await product.findOneAndUpdate(
            { itemId },
            req.body,
            {
                new: true
            }
        );

        //delete the old , stale cache key out of thr redis immediately
        await redisClient.del(cachedKey);

        return res.status(200).json({
            mesagge: 'updated succesfully ',
            data: updatedProduct
        })
    } catch (error) {
        next(error)
    }

}


);

export { cachedProductRouter }
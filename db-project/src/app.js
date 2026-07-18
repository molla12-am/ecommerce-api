import express from 'express';

import { EventEmitter } from 'events';
import { NotFoundError, TimeoutError, ValidationError } from './error.handle.js';
import registerUserRouter from './routes/userRoutes/register.user.routes.js';
import loginUserRoute from './routes/userRoutes/login.user.route.js';
import postBookRoute from './routes/book.routes/post.book.route.js';
import postAuthorRoute from './routes/book.routes/post.author.route.js';
import postTransactionRoute from './routes/transaction.routes/post.transaction.route.js';
import completedPaymentRoute from './routes/transaction.routes/completed.payment.js';
import airouter from './routes/webhook.route/webhook.route.js';
import { postInventoryRoute, postWalletRoute } from './routes/inventory/post.wallet.route.js';
import purchaseRoute from './routes/inventory/purchase.item.route.js';
import postProductRouter from './routes/Redis/post.product.route.js';
import { cachedProductRouter } from './routes/Redis/redis.route.js';
import rateLimiter from './routes/Redis/ratelimit.middleware.js';
import productAggregate from './routes/aggregation/product.aggregation.js';
EventEmitter.defaultMaxListeners = 20;

const app = express();
app.use(express.json());

// create user register app middlewares

app.use('/register', registerUserRouter);

//create user login app midlleware

app.use('/login', loginUserRoute);

app.use('/book', postBookRoute);
app.use('/author', postAuthorRoute);

app.use('/transction', postTransactionRoute);
app.use('/complete', completedPaymentRoute);


app.use('/', airouter);

app.use('/', postInventoryRoute);
app.use('/', postWalletRoute);
app.use('/', purchaseRoute);

app.use('/products', postProductRouter);
app.post('/aggregate-product', productAggregate);

app.use('/product', rateLimiter, cachedProductRouter);
//global error handler
app.use((err, req, res, next) => {
    // to check if the response is already sent
    if (res.headersSent) {
        return next(err);
    };

    //check if the error is abort error
    if (err.name === 'AbortError') {

        return res.status(400).json({
            message: 'the request is cancelled'
        });
    }

    // check if there is operational error
    if (err instanceof ValidationError || err instanceof TimeoutError || err instanceof NotFoundError) {
        return res.status(err.statusCode).json({
            err: err.name,
            message: err.message,
            hint: err.hint
        })
    };


    // catch programmer error
    console.error('internal system error:', err);

    return res.status(500).json({
        error: 'internal server error',
        message: "log again or check your internate connnection",
        hint: 'internal server erro',

    });

});

// to take control unhaneled / not catch errors
process.on('unhandledRejection', (reason) => {
    console.error('unhandeled rejection', reason)
});

export default app;




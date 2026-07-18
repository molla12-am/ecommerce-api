import { Router } from "express";
import User from '../../schema/user.schema.js'
import { NotFoundError } from "../../error.handle.js";
import jwt from 'jsonwebtoken';
const loginUserRoute = Router();

import dotenv from 'dotenv';

dotenv.config({
    path: '../../../.env'
})

loginUserRoute.post('/', async (req, res, next) => {

    const { email, password } = req.body;

    if (!email || !password) {
        console.log('invalid credentials');
        return res.status(400).json({
            message: 'your passord or email is invalid or empity'
        })
    };


    try {


        let user = await User.findOne({ email: email });

        if (!user) {
            return next(new NotFoundError('the user not found'));
        };

        const passwordMatch = await user.comparePassword(password);

        if (!passwordMatch) {
            console.log('incorrect password');
            return res.status(400).json({
                message: 'incorrect passord'
            })
        };


        // set the token

        const token = jwt.sign(
            { email: email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        //to send the data which is json and remove secret
        const fullName = user.fullName
        return res.status(200).send({
            message: 'login successfully',
            user: fullName,
            Token: token
        });

    } catch (error) {
        console.error('error found', error.message);
        next(error);
    }
});


export default loginUserRoute;
import { Router } from "express";
import User from '../../schema/user.schema.js';
import { error } from "node:console";


const registerUserRouter = Router();

registerUserRouter.post('/', async (req, res, next) => {

    const { firstName, lastName, email, password } = req.body;

    try {
        //check if the user enter invallid or empity credentials
        if (!firstName || !lastName || !email || !password) {
            console.error('the user enter incorrect credentials', error.message);
            return res.status(400).json({
                message: 'your credentials are either empity or incorrect , try again!'
            })
        };

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(401).json({
                message: 'the user already exist'
            });
        }

        //create the user

        const user = await User.create({
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: password
        });

        const fullName = user.fullName;

        console.log('the user register succesfully');
        return res.status(200).send({
            message: 'registered sucessfully',
            user: fullName,
            email: email
        }
        )


    } catch (error) {
        console.error('registration error', error.message);
        return next(error);
    }

})


export default registerUserRouter;
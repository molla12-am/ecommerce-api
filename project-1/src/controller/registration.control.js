import registrationModel from "../model/registration.model.js";

const registrationController = async (req, res) => {
    try {
        const {name, email, password, confirmPassword, phone, address, city, state, zip, country} = req.body;
        if(!name || !email || !password || !confirmPassword || !phone || !address || !city || !state || !zip || !country) {
            return res.status(400).json({message: "All fields are required"});
        }
        if(password !== confirmPassword) {
            return res.status(400).json({message: "Password and confirm password do not match"});
        }
        const existingRegistration = await registrationModel.findOne({email});
        if(existingRegistration) {
            return res.status(400).json({message: "Registration already exists"});
        }
        const registration = await registrationModel.create({name, email, password, phone, address, city, state, zip, country});
        res.status(201).json({message: "Registration successful", registration});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};
export default registrationController;
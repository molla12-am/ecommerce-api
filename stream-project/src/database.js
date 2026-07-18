import mongoose, { Schema } from "mongoose";
import dotenv from "dotenv";
//import mongodb-memory-server using default import because it is a default export but with a curly braces cause error
import { MongoMemoryServer } from 'mongodb-memory-server';
import bcrypt from'bcrypt';

import { type } from "node:os";
dotenv.config(
    {path: "./.env"}
);
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected");
    } catch (error) {
        console.log("Error in connecting to database",error);
        try {
            const mongoServer = await MongoMemoryServer.create();
            const mongoUri = mongoServer.getUri();
            await mongoose.connect(mongoUri);
            console.log("MongoDB connected to in-memory server");
        } catch (error) {
            console.log("Error in connecting to in-memory server");
            throw error;
        }

        
    }
};






export default connectDB;
import mongoose, { Schema } from "mongoose";
import dotenv from "dotenv";
//import mongodb-memory-server using default import because it is a default export but with a curly braces cause error
import { MongoMemoryServer,MongoMemoryReplSet } from 'mongodb-memory-server';

dotenv.config(
    {path: "./.env"}
);
const connectDB = async () => {

    
    try {

        // Standardized connection configurations for standalone environments
   

        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected");
    } catch (error) {
        console.log("Error in connecting to database",error);
        try {
            const replset = await MongoMemoryReplSet.create({
                replSet: { storageEngine: 'wiredTiger' }
            });
            const mongoUri = replset.getUri();
            await mongoose.connect(mongoUri);
            console.log("MongoDB connected to in-memory server");
        } catch (error) {
            console.log("Error in connecting to in-memory server");
            throw error;
        }

        
    }
};






export default connectDB;
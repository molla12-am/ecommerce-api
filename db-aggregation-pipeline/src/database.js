import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {MongoMemoryServer} from 'mongodb-memory-server'
dotenv.config({
    path:'./.env'
})

export let memoryServer=null;

const connectdb=async()=>{

try { 
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('mongodb is connected ');
} catch (error) {
    console.log(error);
    console.log('db connection failed, starting to connect with local memory server');

    try {
         memoryServer= await MongoMemoryServer.create();
       const mongouri= memoryServer.getUri();
       await mongoose.connect(mongouri);

    } catch (error) {
        console.error('localMemory failed sever internal error',error)
    }
}

   

 
}

export default connectdb;




import connectdb, {memoryServer} from "./database.js";
import app from "./app.js";
import mongoose from "mongoose";

const startServer= async()=>{
try {
    await connectdb();

    app.on('error',(error)=>{
        console.log('server error', error);
        throw error;
    });

    app.listen(process.env.PORT||8000,()=>{
        console.log(`the server is running on port:${process.env.PORT}`)
    });



/*process.on('SIGTERM', async()=>{
    await mongoose.disconnect();
    if(memoryServer){
       await memoryServer.stop();
    }
     process.exit(0);
})
*/



} catch (error) {
    console.log(error);
    process.exit(1);
}
};

startServer();
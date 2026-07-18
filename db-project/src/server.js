import connectDB from "./database.js";
import { connectRedis } from "./Redis.database.js";
import dotenv from "dotenv";
import app from "./app.js";

//to read .env file
dotenv.config({ path: "./.env" });

//start a server
const startServer = async () => {
    try {
        await connectRedis();
        await connectDB();
        app.on("error", (error) => {
            console.log("Error in server", error);
            throw error;
        });
        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port: ${process.env.PORT}`);
        });
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};
startServer();

export default app;
import connectDB from "./config/database.js";
import dotenv from "dotenv";
dotenv.config({path: "./.env"});
import app from "./app.js";
const startServer = async () => {
    try {
        await connectDB();
        app.on("error", (error) => {
            console.log("Error in server", error);
            throw error;
        });
        app.listen(process.env.PORT||8000, () => {
            console.log(`Server is running on port: ${process.env.PORT}`);
        });
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};
startServer();
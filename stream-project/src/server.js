import connectDB from "./database.js";
import dotenv from "dotenv";
import express from 'express';
dotenv.config({path: "../.env"});

const app=express();

app.use(express.json());
app.use(express.text());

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

export default app;
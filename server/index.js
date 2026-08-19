import express from "express";
import cors from "cors";
import connectDB from "./db/connection.js";

const app = express();
const Port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.listen(Port, () => {
    connectDB();
    console.log(`Server is running on port ${Port}`);
})
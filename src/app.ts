import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import commentsRoutes from "./routes/comments";
import userRoutes from "./routes/user";
import { errorHandler } from "./middleware/error-handler";

dotenv.config();

const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json());

app.use("/api", commentsRoutes);
app.use("/api/us", userRoutes);


//status
app.use('/ping',(req,res)=>{
    res.status(200).json({message:'pong'});
})

app.use(errorHandler);

export default app;

import express from "express" ;
import cors from "cors"; 
import connectDB from "./config/db.js";
import LoginRoutes from "./routes/login.route.js" ; 
import RegisterRoutes from "./routes/register.route.js";


import dotenv from "dotenv";
dotenv.config();


const app= express();
const port= process.env.PORT ||8080;


// Database Connect
    connectDB();

app.use(cors());
app.use(express.json());     

app.use("/api/auth" , LoginRoutes);
app.use("/api/auth" ,RegisterRoutes);

 app.listen(port,() =>{
    console.log(`server is running on ${port}`)
    
});
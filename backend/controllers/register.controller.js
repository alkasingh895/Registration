import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export  const register = async(req , res)=>{
    try {
        const {name , email , password} = req.body;


        if(!name || !email || !password){
            return res.status(400).json({
                message:"All field are required"
            });
        }


        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                message:"user already exists"
            });
        }


        const hashedPassword = await bcrypt.hash(password , 10);

        const user = new User({
            name , 
            email,
            password:hashedPassword

        });


        const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
);


        await user.save();
       
        return res.status(201).json({
            success :true,
            message:"user Registered Sucessfully",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }

        });
        


    } 
    catch (error) {
        return res.status(500).json({
            message:error.message
        });
        
    }
};
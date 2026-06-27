import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invaild Password",
      });
    }

    const token = jwt.sign({ id: user._id },
     process.env.JWT_SECRET, 
     {expiresIn: "7d"}
      
    );

    return res.status(200).json({
      message: "Login Sucessfully",
      token,
      user,
    });
  } catch (error) {
    console.log(error); 
    console.log(error.message); 

    return res.status(500).json({
      message: error.message,
    });
  }
};

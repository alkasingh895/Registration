import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email:String , 
    password :String
});

const User = mongoose.model("User" , userSchema);
// yanha pe user ka matlab hota hai model ka nam user hai  mens  mongoose kahta hai ki main ek user nam ke model bna rha hun jo userSchem ko follow krega  means yanha pe  userSChema ek rule /scture hai jo user nam ke  model follow kerega

export default User ;
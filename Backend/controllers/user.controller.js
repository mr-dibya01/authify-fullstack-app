import User from "../models/user.model.js";
import httpStatus from "http-status"
import bcrypt from "bcryptjs"
import generateToken from "../utils/generateToken.js";
import cloudinary from "../config/cloudinary.js";

export const userRegister = async (req,res) => {
    let { name, contact, email, password, bio } = req.body;
    console.log(req.body);
    let existingUser =await User.findOne({ email });

    if(existingUser){
        return res.status(httpStatus.FOUND).json({ message: `Email ${email} already registered`});
    }

    let hashPass = await bcrypt.hash(password,10);

    let user = new User({ 
        name,
        contact,
        email,
        bio, 
        password: hashPass,
    });
    await user.save();

    if(user._id) {
        let token = generateToken(user._id);
        res.status(httpStatus.OK).json({message: 'User succesfully registered',token});
    } else {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({error: 'Internal server error'});
    }
};


export const userLogin = async (req,res) => {   
    console.log("---user Login-----",req.body); 
    let { email, password } = req.body;
    let userFound = await User.findOne({ email }); 
    console.log(userFound);
    if(!userFound) {
        return res.status(httpStatus.NOT_FOUND).json({ error: 'User not found'});
    }
    // console.log("hiiiiiiiiiiiiii");
    let isMatch = await bcrypt.compare(password,userFound.password);
    if(!isMatch){
        console.log("isMatch",isMatch);
        return res.status(httpStatus.UNAUTHORIZED).json({ error: "Invalid credentials"});
    }

    if(userFound._id) {
        let token = generateToken(userFound._id);
        console.log("Token=",token);
        res.status(httpStatus.OK).json({message: 'User succesfully loged in',token});
    } else {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({error: 'Internal server error'});
    }
}; 

export const viewProfile = async (req,res) => {
    const user = await User.findById(req.user).select('-password');
    res.json(user);
};


export const uploadProfileImage = async (req, res) => {
  const result = await cloudinary.uploader.upload(req.file.path);

  const user = await User.findByIdAndUpdate(
    req.user,
    { profileImage: result.secure_url },
    { new: true }
  );

  res.json({
    message: "Profile image updated",
    image: user.profileImage,
  });
};
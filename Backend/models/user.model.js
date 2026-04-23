import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    password: { type: String, required: true },
    contact: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    bio: String,
    googleId: String,
    avatar: String,
    profileImage: String,
});

const User = mongoose.model('User',userSchema);
export default User;
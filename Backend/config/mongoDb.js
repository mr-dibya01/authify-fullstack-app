import mongoose from "mongoose";

const connectDB = async () => {
    let connectionDb = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Mongo Connected Db HOST ${connectionDb.connection.host}`)
}

export default connectDB;
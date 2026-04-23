import express from "express"
import 'dotenv/config'
import connectDB from "./config/mongoDb.js";
import userRouter from "./routes/user.route.js";
import passport from "passport";
// import cookieParser from "coo";
import "./config/passport.js";
import authRoutes from "./routes/auth.route.js";
import cors from "cors";

const app = express();
const PORT = 5000 || process.env.PORT; 

app.use(express.json());  
app.use(express.urlencoded({ extended: true}));
// app.use(cookieParser());
app.use(passport.initialize());
app.use(cors()); 

connectDB();
 
app.use('/api/user',userRouter);
app.use("/api/auth", authRoutes); 

// app.get('/',(req,res) => {
//     res.send('this is root route');
// });

app.use((err,req,res,next) => {
    console.log("Error",err,"------");
    let { status=400, message="Internal server error" } = err;
    res.status(status).json({error: message})            
})

app.listen(PORT,() => {
    console.log(`Server is listening at PORT ${PORT}`);  
});
  
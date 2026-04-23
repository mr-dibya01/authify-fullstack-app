import { Router } from "express";
import wrapAsync from "../utils/asyncWrap.js";
import upload from "../middlewares/upload.js";
import { userRegister, userLogin, viewProfile, uploadProfileImage  } from "../controllers/user.controller.js"
import { verifyToken  } from "../middlewares/auth.js"

const userRouter = Router();

userRouter.post('/register',wrapAsync(userRegister));

userRouter.post('/login',wrapAsync(userLogin));

userRouter.get('/profile',verifyToken,wrapAsync(viewProfile));

userRouter.post("/profile-image", verifyToken, upload.single("image"), uploadProfileImage);

export default userRouter;

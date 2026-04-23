import httpStatus from "http-status"
import jwt from "jsonwebtoken"


export const verifyToken = (req,res,next) => {

    let authHeader= req.headers.authorization; 
    if(!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(httpStatus.NOT_FOUND).json({error: "No token provided"});
    }

    let token = authHeader.split(" ")[1];
    if(!token) {
        return res.status(httpStatus.NOT_FOUND).json({error: "invalid token"});
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.id; 
        next();
    } catch (err) {
        res.status(400).json({ message: "Invalid token" });
    }
}

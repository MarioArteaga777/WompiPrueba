import jsonwebtoken from "jsonwebtoken";
import {config} from "../../config.js";
 

export const validateAuthCookie = (allowedTypes = []) =>
    {
    return (req,res,next) => {
        try{
            const  { authcookie} = req.cookies;

            console.log(authcookie)

            if(!authcookie){
                return res.status(403).json({message: "NOT FOUND"})
            }

            const decoded = jsonwebtoken.verify(authcookie,config.JWT.secret);
            if(!allowedTypes.includes(decoded.userType)){
                return res.status(401).json({message:"ACCES DENEGADE"})
            }

            console.log(decoded.userType)
            
            next()
        } 
        catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
    }
}
    }
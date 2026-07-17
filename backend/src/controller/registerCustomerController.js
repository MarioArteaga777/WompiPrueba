import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import clientModel from "../models/cliente.js"
import {config} from "../../config.js"


const registerClienteController = {};

registerClienteController.register = async (req,res) =>{
    try{
        let{
        name,
        email,
        password,
        loginAttempts,
        timeOut
      } = req.body 

     const existeClient = await clientModel.findOne({email});

     if(existeClient){
        return res.status(400).json({message: "ADMIN ALREADY EXISTS"})
     }

     const passwordHashed = await bcryptjs.hash( password, 10);
     const randomeCode = crypto.randomBytes(3).toString("hex");

     const token = jsonwebtoken.sign(
        {
            randomeCode,
            name,
            email,
            password: passwordHashed,
            isVerified: false,
            loginAttempts,
            timeOut,

        },
            
        config.JWT.secret,
        {expiresIn: "15m"},

     )
     res.cookie("registrationCookie", token, {maxAge: 15*60*1000})
 
     const transporter = nodemailer.createTransport({
        service: "gmail",
        auth:{
            user: config.email.user_email,
            pass: config.email.user_password
        }
     });

     const mailOptions = {

        from: config.email.user_email,
        to: email,
        subject: "ACCOUNT VERIFICATION",
        text: "Use this code to verify yourself: " + randomeCode + "would expire in 15m"
    }
 
    transporter.sendMail(mailOptions,(error,info) => {
        if(error){
             console.log("error" + error)
        return res.status(500).json({message: "ERROR"})
        }

            return res.status(200).json({message: "EMAIL SEND"})
    });

        
  }  catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
  }
};


registerClienteController.verifyCode = async(req,res) =>{
    try{

        const {verificationCodeRequest} = req.body;

        const token = req.cookies.registrationCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        const { email, name, password, randomeCode : StoredCode} = decoded;


        if(verificationCodeRequest !== StoredCode){
            return res.status(400).json({message: "INVALID CODE"});

        }

        const newClient = new clientModel({name,email,password, isVerified: true})


        await newClient.save();

        res.clearCookie("registrationCookie");
        res.json({message: "EMAIL VERIFIED SUCCESFULLY"})



    }catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
  }
}


export default registerClienteController;


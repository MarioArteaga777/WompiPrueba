import fetch from "node-fetch";
import {config} from "../../config.js"

const wompiController = {};


wompiController.generarToken = async (req,res) =>{
    try{
        const response = await fetch ("https://id.wompi.sv/connect/token",{
            method: "POST",
            headers:{
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body:new URLSearchParams({
                grant_type: config.wompi.grant_type,
                audince: config.wompi.audience,
                client_id: config.wompi.client_id,
                client_secret:config.wompi.client_secret
            }),
        });

        if(!response){
            const error = await response.text();
            return res.status(500).json({error})
        }
        const data = await response.text();
         return res.status(500).json({data})

    }
    catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
  }
}

wompiController.paymentTest = async (req,res) =>{
    try{
        const response = await fetch(
            "https://api.wompi.sv/TransaccionCompra/TokenizadaSin3DS",
            {
                method: "POST",
                headers:{
                "Content-Type": "application/x-www-form-urlencoded",
                Authorization: 'Bearer ${token}'
            },
            body: JSON.stringify(FormData)
            },
        );

        if(!response){
            const error = await response.text();
            return res.status(500).json({error})
        }
        const data = await response.text();
         return res.status(500).json({data})

    }catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
  }
}


export default wompiController;
import ticketModel from "../models/ticketPurchases.js"

const ticketPurchaseController = {};

ticketPurchaseController.getAllPurchases = async (req, res) =>{
    try{
        const purchases = await ticketModel
            .find()
            .populate("customerId", "name email");

            return res.status(200).json(purchases);
    }catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
    }
}


ticketPurchaseController.insertPurchase = async (req, res) =>{
    try{

        const {customerId,quantity,purchaseDate,total,paymentStatus,transactionId} = req.body;

        const newPurchase = new ticketModel({
            customerId,
            quantity,
            purchaseDate,
            total,
            paymentStatus,
            transactionId,
        });

        await newPurchase.save();
        return res.status(200).json({message: "PURCHASE CREATED"})

    }catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
    }
}


ticketPurchaseController.updatePurchase = async (req, res) =>{
    try{

        const {customerId,quantity,purchaseDate,total,paymentStatus,transactionId} = req.body;

        const updatePurchase = await ticketModel.findByIdAndUpdate(
            req.params.id,

            {
            customerId,
            quantity,
            purchaseDate,
            total,
            paymentStatus,
            transactionId,
        },
        {new: true},
    );
        return res.status(200).json({message: "PURCHASE UPDATE"})

    }catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
    }
}




ticketPurchaseController.deletedPurchase = async (req, res) =>{
    try{
        await ticketModel.findByIdAndDelete.params.id;
         return res.status(200).json({message: "PURCHASE DELETED"})

    }catch (error){
        console.log("error" + error)
        return res.status(500).json({message: "INTERNAL SERVER ERROR"})
    }
}


export default ticketPurchaseController;
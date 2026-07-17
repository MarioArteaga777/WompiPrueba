import express from "express";
import ticketPurchaseController from "../controller/ticketPurchaseController.js";
import { validateAuthCookie } from "../middlewares/authMiddlewares.js";

const router = express.Router();


router.route("/")
    .get(validateAuthCookie(["admin"]), ticketPurchaseController.getAllPurchases)
    .post(validateAuthCookie(["customer"]), ticketPurchaseController.insertPurchase)


router.route("/:id")
.put(ticketPurchaseController.updatePurchase)
.delete(validateAuthCookie(["admin"]), ticketPurchaseController.deletedPurchase)


export default router;
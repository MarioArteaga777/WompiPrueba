import express from "express";
import registerClienteRoutes from "./src/routes/registerCliente.js";
import registerAdminRoutes from "./src/routes/registerAdmin.js";
import cookieParser from "cookie-parser";
import loginClienteRoutes from "./src/routes/loginCliente.js";
import loginAdminRoutes from "./src/routes/loginAdmin.js";
import cors from "cors";
import wompiRoutes from "./src/routes/wompi.js";
import ticketPurchaseRoutes from "./src/routes/ticketPurchase.js";
import { validateAuthCookie } from "./src/middlewares/authMiddlewares.js";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);
app.use(cookieParser());

app.use(express.json());
app.use("/api/registerCliente", registerClienteRoutes);
app.use("/api/registerAdmin", registerAdminRoutes);
app.use("/api/loginCliente", loginClienteRoutes);
app.use("/api/loginAdmin", loginAdminRoutes);
app.use("/api/wompi", wompiRoutes);
app.use("/api/ticketPurchases", ticketPurchaseRoutes);

export default app;

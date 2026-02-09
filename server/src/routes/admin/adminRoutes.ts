import express from "express";
import colorRoutes from "./colorRoutes";
import materialRoutes from "./materialRoutes";
import categoryRoutes from "./categoryRoute";
import productRoutes from "./productRoute";
import adminAuthRoute from "./adminAuthRoute";

let adminRoutes = express.Router();


adminRoutes.use("/color", colorRoutes);
adminRoutes.use("/category", categoryRoutes);
adminRoutes.use("/material", materialRoutes);
adminRoutes.use("/product", productRoutes);
adminRoutes.use("/adminauth", adminAuthRoute);

export default adminRoutes;
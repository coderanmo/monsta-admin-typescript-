import express from "express";
import homeRoutes from "./homeRoutes";
const webRoutes = express.Router();

webRoutes.use("/home", homeRoutes);

export default webRoutes;  
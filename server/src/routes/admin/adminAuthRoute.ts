import express from "express";
import { loginAdmin } from "../../controller/admin/adminController";

let adminAuthRoute = express.Router();

adminAuthRoute.post("/login", loginAdmin);


export default adminAuthRoute;  
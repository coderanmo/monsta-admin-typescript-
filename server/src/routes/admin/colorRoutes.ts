import express from "express";
import { colorInsert, colorView, colorUpdate, colorDelete, colorStatus, getSingleColor } from "../../controller/admin/colorController";

let colorRoutes = express.Router();

colorRoutes.post("/create", colorInsert);
colorRoutes.get("/view", colorView)
colorRoutes.get("/single-color/:id", getSingleColor)
colorRoutes.put("/update/:id", colorUpdate)
colorRoutes.delete("/delete/:id", colorDelete)
colorRoutes.put("/color-status/:id", colorStatus)
export default colorRoutes;     
import express from "express";
import { materialInsert, materialView, materialUpdate, materialDelete, materialStatus, getSingleMaterial } from "../../controller/admin/materialController";

let materialRoutes = express.Router();

materialRoutes.post("/create", materialInsert);
materialRoutes.get("/view", materialView)
materialRoutes.get("/single-material/:id", getSingleMaterial)
materialRoutes.put("/update/:id", materialUpdate)
materialRoutes.delete("/delete/:id", materialDelete)
materialRoutes.put("/material-status/:id", materialStatus)

export default materialRoutes;  
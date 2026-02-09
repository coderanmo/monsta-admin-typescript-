import { Router } from "express";
import { productInsert, productUpdate, productDelete, productList, singleProduct, productStatus } from "../../controller/admin/productController";
import { uploadFields } from "../../common/upload";

const productRoutes = Router();

// Define upload fields for product images
const productImageFields = [
    { name: 'productFrontImage', maxCount: 1 },
    { name: 'productBackImage', maxCount: 1 },
    { name: 'productMultipleImage', maxCount: 10 }
];

productRoutes.post("/create", uploadFields(productImageFields, 'product'), productInsert);
productRoutes.get("/view", productList);
productRoutes.get("/single/:id", singleProduct);
productRoutes.put("/update/:id", uploadFields(productImageFields, 'product'), productUpdate);
productRoutes.delete("/delete/:id", productDelete);
productRoutes.put("/status", productStatus);

export default productRoutes;

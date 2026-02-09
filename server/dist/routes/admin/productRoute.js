"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const productController_1 = require("../../controller/admin/productController");
const upload_1 = require("../../common/upload");
const productRoutes = (0, express_1.Router)();
// Define upload fields for product images
const productImageFields = [
    { name: 'productFrontImage', maxCount: 1 },
    { name: 'productBackImage', maxCount: 1 },
    { name: 'productMultipleImage', maxCount: 10 }
];
productRoutes.post("/create", (0, upload_1.uploadFields)(productImageFields, 'product'), productController_1.productInsert);
productRoutes.get("/view", productController_1.productList);
productRoutes.get("/single/:id", productController_1.singleProduct);
productRoutes.put("/update/:id", (0, upload_1.uploadFields)(productImageFields, 'product'), productController_1.productUpdate);
productRoutes.delete("/delete/:id", productController_1.productDelete);
productRoutes.put("/status", productController_1.productStatus);
exports.default = productRoutes;
//# sourceMappingURL=productRoute.js.map
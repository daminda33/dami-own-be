import Product from "../models/product.js";

export function createProduct(req,res){
    const product = new Product(req.body);
    product.save().then(
        res.json({
            message: "Product is created successfully"
        })
    ).catch(
        res.json({
            message: "Failed to create the product"
        })
    )
}
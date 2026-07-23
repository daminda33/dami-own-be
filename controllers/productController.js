import Product from "../models/product.js";

export async function createProduct(req, res) {

    if (req.user == null) {
        res.status(403).json({
            message: " Please login to create user"
        })
        return;
    }
    if (req.user.role != "admin") {
        res.json({
            message: " Please login as admin to create products"
        })
        return;
    }


    const product = new Product(req.body);

    try {
        const response = await product.save()

        res.json({
            message: "Product is created successfully",
            product: response
        })

    }
    catch (error) {

        console.error("Error creating the product", error);
        return res.statu(500).json({
            message: "Failed to create the product"
        })
    };
}
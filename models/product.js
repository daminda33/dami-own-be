import mongoose from "mongoose";

const productSchema = new mongoose.Schema ({
    name: 
    {
        type: String,
        required: true
    },
    description: 
    { type: String,
    require: true
    }

})

const Product = mongoose.model("products",productSchema)

export default Product;
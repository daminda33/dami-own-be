import express from "express";
import mongoose from "mongoose";
import userRouter from "./routers/userRouter.js";
import productRouter from "./routers/productRouter.js";
import jwt from "jsonwebtoken"

const connectionString = "mongodb+srv://admin:123@cluster0.k8iuz6g.mongodb.net/?appName=Cluster0"
mongoose.connect(connectionString).then(
    () => {
        console.log("db connected")
    }
).catch((err) => {
    console.error("Connection Error:", err);
});

const app = express();
app.use(express.json());

app.use(
    (req, res, next) => {
        const value = req.header("Authorization")
        if (value != null) {
            const token = value.replace("Bearer ", "")
            jwt.verify(token, "dami-own-33",
                (err, decoded) => {
                    if (decoded == null) {
                        res.status(403).json({
                            message: "Forbidden"
                        })
                    } else {
                        req.user = decoded;
                        next();
                    }
                }
            )
        }else(
            next()
        )
        
    }
)

app.use("/user", userRouter)
app.use("/product", productRouter)

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
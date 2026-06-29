import mongoose from "mongoose";

const userSchema = new mongoose.Schema({ // developing schema for a user model
    firstName: {
        type: String,
        required : true
    },
    lastName: {
        type: String,
        required : true
    },
    email: {
        type: String,
        required : true,
        unique: true
    },
    password: {
        type: String,
        required : true
    },
    role: {
        type: String,
        required : true,
        default: "user"
    },
    isBlocked:{
        type: String,
        required : true,
        default: false
    },
    isEmailVerified:{
        type: Boolean,
        default: false
    },
    image:{
        type:String,
        default:"https://sl.bing.net/gJKfR2o2yCO"
    }
})

const User = mongoose.model("users", userSchema) // developing the model User

export default User;

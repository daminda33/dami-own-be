import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export function createUser(req, res) {

    if (req.user == null){
        res.status(403).json({
            message: " Please login to create user"
        })
        return;
    }
    if (req.user.role != "admin"){
        res.json({
            message: " Please login as admin to create users"
        })
        return;
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10)

    const userData = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        password: hashedPassword
    }
    const user = new User(userData)

    user.save()
        .then(
            () => {
                console.log("User has been created successfully");

                res.json({
                    message: " User has been created successfully"
                });

            })
        .catch((err) => {
            console.error(err);

            res.status(500).json({
                message: "Failed to create the user"
            });
        })
}

export function loginUser(req, res) {
    const email = req.body.email;
    const password = req.body.password;
    User.findOne(
        {
            email: email
        }
    ).then(
        (user) => {
            if (user == null) {
                res.status(404).json(
                    {
                        message: "user not found"
                    }
                )
            } else {
               const isPasswordCorrect = bcrypt.compareSync(password,user.password)

               if (isPasswordCorrect) {

                const value = jwt.sign({
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                    isBlocked: user.isBlocked,
                    isVerified: user.isVerified,
                    image : user.image
                },"dami-own-33")
                res.json({
                    value : value,
                    message: "login successful"
                })
               }else{
                res.status(403).json({
                    message: "Unauthorized access"
                })
               }

            }

        }

    ).catch((err) => {
        console.log(err);
        res.status(404).json({
            message: "wrong user name"
        })
    })

}

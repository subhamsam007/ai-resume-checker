// this file is used to handle the authentication of the user and it is used to register a new user in the database
const userModel = require("../models/user.models")
const jwt = require("jsonwebtoken") // Import the jsonwebtoken library to create and verify JWT tokens for user authentication.
const  bcrypt = require("bcrypt") // Import the bcrypt library to securely hash and compare passwords for user authentication.

/** it is used to register a new user in the database
 * @name registerUserController
 * @description to register for a new user
 * @access public
 */
async function registerUserController(req, res) {

    try{
        const { username, email, password } = req.body // it is used to get the username, email and password from the request body
        if(!username || !email || !password){ // it is used to check if the username, email and password are not empty
            return res.status(400).json({ message: "All fields are required" }) // it is used to return a 400 status code with a message if any of the fields are empty
        }
        const isUserAlreadyExist = await userModel.findOne({
            $or:[{ email: email }, { username: username }] // it is used to check if the user already exists in the database by checking the email and username
        })
        if(isUserAlreadyExist){
            return res.status(400).json({ message: "User already exists" })
        }

           const hash = await bcrypt.hash(password, 10) // Hash the password with a salt round of 10 for security.

        const  user = await userModel.create({
            username,
            email,
            password: hash
        })
        const token = jwt.sign({
            userId: user._id
        }, process.env.JWT_SECRET,
         { expiresIn: "1d" })

         return res.status(201).json({
            message: "User registered successfully",
            user:{
                username: user.username,
                id: user._id,
                email: ueser.email
            }
         })

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" })
    }


}

module.exports = { 
    registerUserController // export it to use in auth.routes .js 

 }
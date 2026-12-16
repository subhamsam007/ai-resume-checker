// this file is used to handle the authentication of the user and it is used to register a new user in the database
const userModel = require("../models/user.models")
const jwt = require("jsonwebtoken") // Import the jsonwebtoken library to create and verify JWT tokens for user authentication.
const  bcrypt = require("bcrypt") // Import the bcrypt library to securely hash and compare passwords for user authentication.
const tokenBlacklistModel = require("../models/blacklist.model") // Import the tokenBlacklistModel to manage blacklisted tokens for user logout functionality.





// ------------------------------(api auth logic start)-------------------------------------------------










/** it is used to register a new user in the database
 * @name registerUserController
 * @description to register for a new user
 * @access public
 */

//  registerUserController is an asynchronous function that handles the registration of a new user. It takes in a request and response object as parameters. The function first extracts the username, email, and password from the request body. It then checks if any of these fields are empty and returns a 400 status code with an error message if they are. Next, it checks if a user with the same email or username already exists in the database. If so, it returns a 400 status code with an error message. If the user does not exist, it hashes the password using bcrypt and creates a new user in the database. Finally, it generates a JWT token for the newly registered user and returns a 201 status code with a success message and the user's information.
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
            return res.status(400).json({ message: "User already exists with this email and username" })
        }

           const hash = await bcrypt.hash(password, 10) // Hash the password with a salt round of 10 for security.

        const  user = await userModel.create({
            username,
            email,
            password: hash
        })
        const token = jwt.sign({
            id: user._id
        }, process.env.JWT_SECRET,
         { expiresIn: "1d" })

         res.cookie("token", token) // important to set the cookie in the response so that the client can store it and use it for subsequent requests.
         return res.status(201).json({
            message: "User registered successfully",
            user:{
                username: user.username,
                id: user._id,
                email: user.email
            }
         })

    } catch (error) {
        console.error("Registration failed:", error)
        return res.status(500).json({ message: "Internal server error" })
    }


}


/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {

    const { email, password } = req.body

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password) // this line is used to compare the password entered by the user with the hashed password stored in the database using bcrypt's compare function. It returns a boolean value indicating whether the passwords match or not.

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    // Generate a JWT token for the authenticated user using the jsonwebtoken library. The token contains the user's ID and username, is signed with a secret key from the environment variables, and has an expiration time of 1 day.
    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token)
    res.status(200).json({
        message: "User loggedIn successfully.",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}




/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token

    if (token) {
        await tokenBlacklistModel.create({ token })
    }

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })
}



/**
 * @name getMeController
 * @description get the current logged in user details.
 * @access private
 */
async function getMeController(req, res) {

    // Accept userId for tokens issued by earlier versions of registration.
    const userId = req.user.id || req.user.userId
    if (!userId) {
        return res.status(401).json({ message: "Invalid authentication token." })
    }

    const user = await userModel.findById(userId)
    if (!user) {
        return res.status(401).json({ message: "User not found. Please log in again." })
    }


    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}











module.exports = { 
    registerUserController, // export it to use in auth.routes .js 
    loginUserController, // export it to use in auth.routes .js
    logoutUserController, // export it to use in auth.routes .js
    getMeController // export it to use in auth.routes .js

 }  
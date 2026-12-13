// this file is used to define the routes for the authentication of the user and it is used to register a new user in the database
const { Router } = require("express") // it is  used to create a new router object in your application. Routers are used to define routes for different parts of your application, allowing you to organize your code better and separate concerns.



const authController = require("../controller/auth.controller") // it is used to import the auth controller module, which contains the logic for handling authentication-related requests, such as user registration and login.


const authMiddleware = require("../middlewares/auth.middleware") // it is used to import the authentication middleware module, which contains the logic for protecting routes by requiring a valid JWT in the request cookie.

//-------------------------------------


const authRouter = Router()

/**
 * @route POST api/auth/register
 * @description to register for a new user
 * @access public
 */
authRouter.post("/register", authController.registerUserController) // it is used to define a POST route for user registration. When a POST request is made to /api/auth/register, the registerUserController function from the auth controller will be executed to handle the request.

/**
 * @route POST api/auth/login
 * @description login a user, expects email and password in the request body
 * @access Public
 */
authRouter.post("/login", authController.loginUserController) // it is used to define a POST route for user login. When a POST request is made to /api/auth/login, the loginUserController function from the auth controller will be executed to handle the request.



/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
authRouter.get("/logout", authController.logoutUserController)




/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */
authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController)// it is used to define a GET route for fetching the current logged-in user's details. The authMiddleware.authUser function is used to protect this route, ensuring that only authenticated users can access it. When a GET request is made to /api/auth/get-me, the getMeController function from the auth controller will be executed to handle the request.







module.exports = authRouter

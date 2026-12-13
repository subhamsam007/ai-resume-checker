// this file is used to define the routes for the authentication of the user and it is used to register a new user in the database
const { Router } = require("express") // it is  used to create a new router object in your application. Routers are used to define routes for different parts of your application, allowing you to organize your code better and separate concerns.
const authController = require("../controller/auth.controller") // it is used to import the auth controller module, which contains the logic for handling authentication-related requests, such as user registration and login.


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







module.exports = authRouter

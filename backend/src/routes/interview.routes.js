const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware") // Import the authentication middleware
const interviewController = require("../controller/interviewController") // Import the interview controller
const upload = require("../middlewares/file.middleware") // Import the file upload middleware



const  interviewRouter = express.Router()

/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description,resume pdf and job description.
 * @access private
 */

interviewRouter.post("/", authMiddleware.authUser,upload.single("resume") ,interviewController.generateInterViewReportController)
// this route is used to generate a new interview report based on the user's self-description, resume PDF, and job description. It is a private route, meaning that only authenticated users can access it. The authMiddleware.authUser function is used to protect this route, ensuring that only users with a valid JWT in their request cookie can access it. When a POST request is made to /api/interview/, the generateInterViewReportController function from the interview controller will be executed to handle the request.









module.exports = interviewRouter
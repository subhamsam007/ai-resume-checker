const express = require("express")
const authRouter = require("./routes/auth.routes")
const cookieParser = require("cookie-parser") // it is used to parse the cookies attached to the client request object. It allows you to access and manipulate cookies in your Express application, making it easier to work with user sessions and authentication.


const app = express()

app.use(express.json())
app.use(cookieParser())

// for the auth routes (only)
app.use("/api/auth", authRouter)


module.exports = app

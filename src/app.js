const express = require("express")
const authRouter = require("./routes/auth.routes")

const app = express()

app.use(express.json())

// for the auth routes (only)
app.use("/api/auth", authRouter)


module.exports = app

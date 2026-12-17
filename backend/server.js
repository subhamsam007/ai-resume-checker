require("dotenv").config()
 // for the .env file
const app = require("./src/app")
const connectToDatabase = require("./src/config/Database")
// const ans = require("./src/services/ai.service") 







// ans()
connectToDatabase()




app.listen(3000, () => {
    console.log("server is running on port 3000")
})
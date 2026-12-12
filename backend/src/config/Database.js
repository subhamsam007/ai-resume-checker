// Import the Mongoose library to provide MongoDB connection and database operations.
const mongoose = require("mongoose")






// Define an asynchronous function that will connect this application to MongoDB.
async function connectToDatabase() {
    // Attempt the database connection and handle any connection errors safely.
    try {
        // Wait for Mongoose to connect using the MongoDB URL stored in environment variables.
        const mongoUri = process.env.MONGO_URI
        if (!mongoUri) {
            throw new Error("Missing required environment variable: MONGO_URI")
        }
        await mongoose.connect(mongoUri, { dbName: "interview" })
        // Print a success message after the database connection is established.
        console.log("connected to database")


     
    // Run this block if connecting to MongoDB throws an error.
    } catch (error) {
        // Print the error details to the console so the connection problem can be diagnosed.
        console.log(error)
    }
}

// Export the connection function so other files can import and execute it.
module.exports = connectToDatabase
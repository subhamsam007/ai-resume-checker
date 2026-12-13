// This file defines the Mongoose model used to store invalidated or blacklisted authentication tokens.
const mongoose = require('mongoose') // Import Mongoose to define the schema and create the database model.


const blacklistTokenSchema = new mongoose.Schema({ // Create a new Mongoose schema for storing blacklisted tokens.
    token: { // Define the document field that contains the revoked authentication token.
        type: String, // Store the token value as a string.
        required: [ true, "token is required to be added in blacklist" ] // Require a token and provide a validation error message when missing.
    } // Close the token field configuration.
}, { // Start the schema options object.
    timestamps: true // Automatically add createdAt and updatedAt fields to each blacklist document.
}) // Finish creating the blacklist token schema.

const tokenBlacklistModel = mongoose.model("blacklistTokens", blacklistTokenSchema) // Register the schema as the "blacklistTokens" Mongoose model.


module.exports = tokenBlacklistModel // Export the blacklist token model for use in other backend files.
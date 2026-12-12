// this folder is use for creating the schema for the user model and it is used to define the structure of the user data that will be stored in the database. It defines the fields and their data types, as well as any validation rules or constraints that should be applied to the data. The user model can then be used to create, read, update, and delete user data in the database.
const mongoose = require("mongoose") // using mongoose to create the schema

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "username already taken"],
        required: true,
    },
    email: {
        type: String,
        unique: [true, "email already taken"], // completing the line shown in the editor
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel

// Purpose: Send authentication requests from the frontend to the backend API.
// These functions cover registration, login, logout, and the current user's details.

// Import Axios, which is used to make HTTP requests to the backend.
import axios from "axios"


// Create a reusable Axios client with the backend address and cookie support.
const api = axios.create({
    // Send requests to the backend server running locally on port 3000.
    baseURL: "http://localhost:3000",
    // Allow browser cookies, including the authentication token cookie, on requests.
    withCredentials: true
})



// Register a new user using their username, email, and password.
export async function register({ username, email, password }) {

    // Handle a successful request or any error raised while registering.
    try {
        // Send the registration details to the backend registration endpoint.
        const response = await api.post('/api/auth/register', {
            // Include the user's name, email address, and password in the request body.
            username, email, password
        })

        // Return the backend's response data to the component that called this function.
        return response.data

    // Handle errors from the registration request.
    } catch (err) {

        // Print the error to the browser console to help with debugging.
        console.log(err)

    }

}




// Log in an existing user using their email address and password.
export async function login({ email, password }) {

    // Handle a successful request or any error raised while logging in.
    try {

        // Send the login details to the backend login endpoint.
        const response = await api.post("/api/auth/login", {
            // Include the user's email address and password in the request body.
            email, password
        })

        // Return the backend's response data to the component that called this function.
        return response.data

    // Handle errors from the login request.
    } catch (err) {
        // Print the error to the browser console to help with debugging.
        console.log(err)
    }

}


// Log out the current user by calling the backend logout endpoint.
export async function logout() {
    // Handle a successful request or any error raised while logging out.
    try {

        // Send a request to the backend logout endpoint.
        const response = await api.get("/api/auth/logout")

        // Return the backend's response data to the component that called this function.
        return response.data

    // Catch logout request errors; this empty block currently ignores those errors.
    } catch (err) {

    }
}



// Request the details of the currently authenticated user from the backend.
export async function getMe() {

    // Handle a successful request or any error raised while fetching the user.
    try {

        // Call the protected endpoint that returns the current user's details.
        const response = await api.get("/api/auth/get-me")

        // Return the backend's response data to the component that called this function.
        return response.data

    // Handle errors from the current-user request.
    } catch (err) {
        // Print the error to the browser console to help with debugging.
        console.log(err)
    }

}
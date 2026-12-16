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
    const response = await api.post('/api/auth/register', {
        username, email, password
    })
    return response.data
}




// Log in an existing user using their email address and password.
export async function login({ email, password }) {
    const response = await api.post("/api/auth/login", {
        email, password
    })
    return response.data
}


// Log out the current user by calling the backend logout endpoint.
export async function logout() {
    const response = await api.get("/api/auth/logout")
    return response.data
}



// Request the details of the currently authenticated user from the backend.
export async function getMe() {
    const response = await api.get("/api/auth/get-me")
    return response.data
}
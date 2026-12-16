// Purpose: Define the frontend URLs and the page component rendered at each URL.
// Import React Router's browser-based router creator.
import { createBrowserRouter } from "react-router";
// Import the login page shown at the /login URL.
import Login from "../features/auth/pages/login";
// Import the registration page shown at the /register URL.
import Register from "../features/auth/pages/register";
import Home from "../features/home/pages/Home";
import Protected from "../features/auth/components/Protected";

// Create and export the router configuration for the application.
export const router = createBrowserRouter([
    {
        path: "/",
        element: <Protected><Home /></Protected>
    },
    // Configure the login page route.
    {
        // Match this route when the browser visits /login.
        path: "/login",
        // Render the Login component for this route.
        element: <Login />
    },
    // Configure the registration page route.
    {
        // Match this route when the browser visits /register.
        path: "/register",
        // Render the Register component for this route.
        element: <Register />
    }
    // Close the route list passed to the router.
])
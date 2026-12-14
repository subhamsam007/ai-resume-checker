// Purpose: Define which authentication page React Router displays for each URL.
// The app imports this router to navigate between the login and registration pages.

// Import the function that creates a browser-based router using the History API.
import { createBrowserRouter } from "react-router";
// Import the login page component shown at the /login address.
import Login from "../features/auth/pages/login.jsx";
// Import the registration page component shown at the /register address.
import Register from "../features/auth/pages/register.jsx";

// Create and export the application's router so other files can provide it to React.
export const router = createBrowserRouter([
    // Configure the page to render when the browser visits /login.
    {
        // Match this route to the /login URL.
        path: "/login",
        // Render the Login component for this route.
        element: <Login />
    },
    // Configure the page to render when the browser visits /register.
    {
        // Match this route to the /register URL.
        path: "/register",
        // Render the Register component for this route.
        element: <Register />
    }
])
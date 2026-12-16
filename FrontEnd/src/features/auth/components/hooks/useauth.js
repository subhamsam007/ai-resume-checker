// Purpose: Provide components with authentication actions and shared user/loading state.
// Import React's context-reading hook.
import { useContext } from "react";
// Import the shared authentication context.
import { AuthContext } from "../../auth-context.js";
// Import functions that call the backend authentication API.
import { login, register, logout } from "../../services/auth.api";



// Define a custom hook that exposes authentication state and actions.
export const useAuth = () => {

    // Read the nearest AuthContext provider's value.
    const context = useContext(AuthContext)
    // Get the current user, its updater, and the loading state and updater from context.
    const { user, setUser, loading, setLoading } = context


    // Define the action used by the UI to sign in with an email and password.
    const handleLogin = async ({ email, password }) => {
        // Mark authentication as in progress while the login request runs.
        setLoading(true)
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return data.user
        } finally {
            setLoading(false)
        }
    }

    // Define the action used by the UI to create an account.
    const handleRegister = async ({ username, email, password }) => {
        // Mark authentication as in progress while the registration request runs.
        setLoading(true)
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            return data.user
        } finally {
            setLoading(false)
        }
    }

    // Define the action used by the UI to sign the current user out.
    const handleLogout = async () => {
        // Mark authentication as in progress while the logout request runs.
        setLoading(true)
        try {
            // Ask the backend to end the current session.
            await logout()
            // Remove the current user from shared context.
            setUser(null)
        } finally {
            // Always clear the loading state after the logout request finishes.
            setLoading(false)
        }
    }

    // Return authentication state and actions for components that call this hook.
    return { user, loading, handleRegister, handleLogin, handleLogout }
// Close the custom hook definition.
}
// Purpose: Share authentication state with components throughout the React app.
// Import the tools for creating context and storing component state.
import { useEffect, useState } from "react";
import { AuthContext } from "./auth-context.js";
import { getMe } from "./services/auth.api";

// Define a provider component that makes authentication state available to its children.
export const AuthProvider = ({ children }) => { 

    // Store the signed-in user's information, or null when no user is signed in.
    const [user, setUser] = useState(null)
    // Track whether an authentication-related operation or initial user lookup is running.
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let isMounted = true;

        const restoreSession = async () => {
            try {
                const data = await getMe();
                if (isMounted) {
                    setUser(data.user);
                }
            } catch (error) {
                if (isMounted) {
                    setUser(null);
                    if (error.response?.status !== 401) {
                        console.error("Unable to restore the authentication session.", error);
                    }
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        restoreSession();
        return () => {
            isMounted = false;
        };
    }, []);

    // Return the provider that shares these state values and update functions.
    return (
        // Make user and loading state available to any descendant using AuthContext.
        <AuthContext.Provider value={{user,setUser,loading,setLoading}} >
            {/* Render the components wrapped by this provider. */}
            {children}
        {/* Close the context provider after rendering its children. */}
        </AuthContext.Provider>
    )

    
// Close the AuthProvider component definition.
}
// Purpose: Share authentication state across React components without passing it through every component.
// Wrap the app in AuthProvider so child components can read or update the current user and loading status.

// Import React's context feature for sharing values and state for storing those values.
import { createContext,useState } from "react";


// Create a context that components can use to access shared authentication data.
export const AuthContext = createContext()


// Define a provider component that makes authentication state available to its child components.
export const AuthProvider = ({ children }) => { 

    // Store the signed-in user; null means that no user is currently set.
    const [user, setUser] = useState(null)
    // Track whether authentication information is still being loaded.
    const [loading, setLoading] = useState(true)

    


    // Return the context provider that shares the state with everything rendered inside it.
    return (
        // Provide the user and loading state, along with their setter functions, to context consumers.
        <AuthContext.Provider value={{user,setUser,loading,setLoading}} >
            {/* Render the components nested inside AuthProvider so they can access the shared context. */}
            {children}
        </AuthContext.Provider>
    )

    
}
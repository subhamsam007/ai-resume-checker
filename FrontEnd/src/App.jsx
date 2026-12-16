
import { RouterProvider } from "react-router"
import { router } from "./routes/app.routes.jsx"

import { AuthProvider } from "./features/auth/auth.context.jsx"

function App() {
  return (
    // this will warp the whole thing
    <AuthProvider>   
      <RouterProvider router={router} /> 
    </AuthProvider>
    
  )
}

export default App

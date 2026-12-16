import { useState } from 'react'
import "../pages/auth.scss"
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../components/hooks/useauth'


const Login = () => {
const { loading, handleLogin } = useAuth()

  const navigate = useNavigate()

  const [email, setEmail]= useState("")
  const [password, setPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const handleSubmit = async (e) => {
        e.preventDefault()
        setErrorMessage("")
        try {
            const user = await handleLogin({email,password})
            if (user) navigate('/')
        } catch (error) {
            setErrorMessage(error.response?.data?.message || "Unable to log in. Please check your details and try again.")
        }
    }
    if(loading){
        return (<main role="status" aria-live="polite"><h1>Loading.......</h1></main>)
    }


  return (
   <main>
            <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
                    {errorMessage && <p role="alert">{errorMessage}</p>}
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email" id="email" name='email' placeholder='Enter email address' />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => {setPassword(e.target.value) }}
                            type="password" id="password" name='password' placeholder='Enter password' />
                    </div>
                    <button className='button primary-button' >Login</button>
                </form>
                <p>Don't have an account? <Link to={"/register"} >Register</Link> </p>
            </div>
        </main>
    )
}

export default Login

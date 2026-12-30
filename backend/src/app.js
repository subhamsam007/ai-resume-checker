const express = require("express")

const cookieParser = require("cookie-parser") // it is used to parse the cookies attached to the client request object. It allows you to access and manipulate cookies in your Express application, making it easier to work with user sessions and authentication.
const  cors = require("cors")

// require for all routes
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")






const app = express()

app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use("/api/auth", authRouter) // Mount the authentication endpoints under /api/auth.

app.use("/api/interview", interviewRouter) // Mount the interview endpoints under /api/interview.

// Show a simple homepage because this project currently contains a backend, not a separate frontend.
app.get("/", (req, res) => {
    res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Career Assistant</title>
    <style>
        * { box-sizing: border-box; }
        body {
            min-height: 100vh;
            margin: 0;
            display: grid;
            place-items: center;
            padding: 24px;
            color: #172033;
            background: linear-gradient(135deg, #eef2ff, #f8fafc 55%, #e0f2fe);
            font-family: Arial, sans-serif;
        }
        main {
            width: min(680px, 100%);
            padding: clamp(32px, 7vw, 64px);
            border: 1px solid #e2e8f0;
            border-radius: 24px;
            background: rgba(255, 255, 255, 0.94);
            box-shadow: 0 24px 70px rgba(30, 41, 59, 0.12);
        }
        .label {
            color: #4f46e5;
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
        }
        h1 { margin: 16px 0; font-size: clamp(2.2rem, 7vw, 3.5rem); }
        p { color: #475569; font-size: 1.1rem; line-height: 1.7; }
        .status {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-top: 16px;
            padding: 12px 16px;
            border-radius: 999px;
            color: #166534;
            background: #f0fdf4;
            font-weight: 600;
        }
        .dot { width: 9px; height: 9px; border-radius: 50%; background: #22c55e; }
        code { color: #4338ca; }
    </style>
</head>
<body>
    <main>
        <div class="label">Your next step starts here</div>
        <h1>AI Career Assistant</h1>
        <p>A home page for your career assistant project. The backend is running and ready for you to build out career tools and features.</p>
        <div class="status"><span class="dot"></span>Website server is running</div>
        <p>Authentication API: <code>/api/auth</code></p>
    </main>
</body>
</html>`)
})

// List the authentication endpoints available through the API.
app.get("/api", (req, res) => {
    res.json({
        message: "AI Career Assistant API",
        endpoints: [
            "POST /api/auth/register",
            "POST /api/auth/login",
            "GET /api/auth/logout",
            "GET /api/auth/get-me"
        ]
    })
})

// Mount the authentication endpoints under /api/auth.
app.use("/api/auth", authRouter)


module.exports = app

// Purpose: Protect routes by requiring a valid, non-revoked JWT in the request cookie.
// Routes use this middleware before their handlers so only authenticated users can continue.

// Load jsonwebtoken so this middleware can validate incoming JWTs.
const jwt = require("jsonwebtoken")


// Load the model used to check whether a token has been revoked.
const tokenBlacklistModel = require("../models/blacklist.model")



//------------------------------------------------------------------------------------------------------


// Authenticate a request before allowing it to continue to the route handler.
async function authUser(req, res, next) {

    // Read the JWT from the token cookie attached to the request.
    const token = req.cookies.token

    // Reject the request if the client did not send a token cookie.
    if (!token) {
        // Return HTTP 401 with a message explaining that a token is required.
        return res.status(401).json({
            message: "Token not provided."
        })
    }

    // Look up the token to see whether it has been added to the revocation list.
    const isTokenBlacklisted = await tokenBlacklistModel.findOne({
        // Match the blacklist record against the token from this request.
        token
    })

    // Reject the request if this token was previously revoked.
    if (isTokenBlacklisted) {
        // Return HTTP 401 because a revoked token cannot authenticate the user.
        return res.status(401).json({
            message: "token is revoked, please login again."
        })
    }

    // Verify the token signature and handle tokens that cannot be verified.
    try {
        // Decode the token only if it is valid and signed with the configured secret.
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // Attach the decoded user information for downstream middleware and routes.
        req.user = decoded

        // Pass control to the next middleware or route handler.
        next()

    // Handle invalid, expired, or otherwise unverifiable tokens.
    } catch (err) {

        // Return HTTP 401 when JWT verification fails.
        return res.status(401).json({
            message: "Invalid token."
        })
    }

}

// Export the authentication middleware so other modules can use it.
module.exports = { authUser }
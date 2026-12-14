// Purpose: Show the landing page and provide navigation to the authentication pages.

// Import Link to navigate between pages without reloading the application.
import { Link } from "react-router";

// Render the career assistant landing page.
function Home() {
    // Return the homepage content to React.
    return (
        // Group the homepage content into a semantic main section.
        <main className="home-page">
            // Present the app name and a short introduction.
            <section className="home-card">
                // Identify the product on the landing page.
                <p className="home-eyebrow">AI-powered career assistant</p>
                // Show the main homepage heading.
                <h1>Build your next career move.</h1>
                // Explain what users can do with the application.
                <p className="home-description">
                    Get started by signing in or creating an account.
                </p>
                // Group the links to the login and registration pages.
                <nav className="home-actions" aria-label="Account options">
                    // Navigate to the login page.
                    <Link className="home-button home-button-primary" to="/login">
                        Log in
                    </Link>
                    // Navigate to the registration page.
                    <Link className="home-button home-button-secondary" to="/register">
                        Create account
                    </Link>
                </nav>
            </section>
        </main>
    );
}

// Export the page so the router can render it at the root URL.
export default Home;

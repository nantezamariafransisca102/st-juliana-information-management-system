import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";


function App() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/accounts/login/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        username,
                        password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.error || "Invalid username or password.");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            navigate(`/${data.user.role.toLowerCase()}`);

            console.log("LOGIN SUCCESS:", data);
        } catch (error) {
            setMessage("Unable to connect to the server.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            <section className="login-card">
                <div className="brand">
                    <div className="brand-mark">SJ</div>

                    <h1>St Juliana</h1>
                    <h2>Primary School</h2>

                    <p>School Management Information System</p>
                </div>

                <div className="welcome">
                    <h3>Welcome Back</h3>
                    <p>Sign in to access your account</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    <label htmlFor="username">Username</label>

                    <input
                        id="username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                {message && (
                    <p
                        className={
                            message.startsWith("Welcome") ? "success-message" : "error-message"
                        }
                    >
                        {message}
                    </p>
                )}

                <footer>© 2026 St Juliana Primary School</footer>
            </section>
        </main>
    );
}

export default App;
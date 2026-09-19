import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div>
            <h1>Welcome, {user?.first_name || user?.username}!</h1>
            <p>Your role: {user?.role}</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Dashboard;
import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post("/login", form);
            localStorage.setItem("token", res.data.access_token);
            navigate("/profile");
        } catch (err) {
            alert("Invalid credentials");
        }
    };

    /* 🔹 Inline Styles */
    const container = {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f4f6f8",
    };

    const card = {
        background: "#fff",
        padding: "30px",
        borderRadius: "10px",
        width: "350px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    };

    const input = {
        width: "100%",
        padding: "10px",
        margin: "10px 0",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "14px",
    };

    const button = {
        width: "100%",
        padding: "10px",
        background: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "15px",
        marginTop: "10px",
    };

    return (
        <div style={container}>
            <div style={card}>
                <h2 style={{ textAlign: "center" }}>Login</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        required
                        style={input}
                    />
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        onChange={handleChange}
                        required
                        style={input}
                    />
                    <button type="submit" style={button}>
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;

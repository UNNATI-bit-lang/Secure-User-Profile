import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        aadhaar: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post("/register", form);
            alert("Registration successful!");
            navigate("/login");
        } catch (err) {
            alert("Registration failed");
        }
    };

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
        width: "400px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    };

    const input = {
        width: "100%",
        padding: "10px",
        margin: "8px 0",
        borderRadius: "6px",
        border: "1px solid #ccc",
    };

    const button = {
        width: "100%",
        padding: "10px",
        background: "#16a34a",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        marginTop: "10px",
    };

    return (
        <div style={container}>
            <div style={card}>
                <h2 style={{ textAlign: "center" }}>Register</h2>
                <form onSubmit={handleSubmit}>
                    <input name="name" placeholder="Name" onChange={handleChange} required style={input} />
                    <input name="email" placeholder="Email" onChange={handleChange} required style={input} />
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        onChange={handleChange}
                        required
                        style={input}
                    />
                    <input
                        name="aadhaar"
                        placeholder="Aadhaar / ID"
                        onChange={handleChange}
                        required
                        style={input}
                    />
                    <button type="submit" style={button}>
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Register;

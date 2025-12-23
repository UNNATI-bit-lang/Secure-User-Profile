import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Profile() {
    const [profile, setProfile] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        API.get("/profile")
            .then((res) => setProfile(res.data))
            .catch(() => {
                alert("Session expired");
                localStorage.removeItem("token");
                navigate("/login");
            });
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    if (!profile) return <p style={{ textAlign: "center" }}>Loading...</p>;

    return (
        <div style={{
            maxWidth: "400px",
            margin: "80px auto",
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px"
        }}>
            <h2 style={{ textAlign: "center" }}>User Profile</h2>

            <p><b>Name:</b> {profile.name}</p>
            <p><b>Email:</b> {profile.email}</p>
            <p><b>Aadhaar:</b> {profile.aadhaar}</p>


            <button
                onClick={logout}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginTop: "15px",
                    background: "#e63946",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                }}
            >
                Logout
            </button>
        </div>
    );
}

export default Profile;

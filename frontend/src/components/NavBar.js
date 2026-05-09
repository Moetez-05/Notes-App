import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./NavBar.css";

function NavBar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [toast, setToast] = useState(null);
  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:8000/api/logout",{},{headers: {Authorization: `Bearer ${localStorage.getItem("token")}`},});
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      showToast("Déconnexion réussie", "success");
      setTimeout(() => {
        navigate("/login");
      },1000);
  
    } catch (err) {
      showToast("Erreur serveur lors de la déconnexion", "error");
    }
  };
  return (
    <div>
      <div className="navbar">
        <div className="navbar-left">
          <span className="logo-text">Notes App</span>
        </div>
        <div className="navbar-right">
          <span>👤 {user?.name}</span>
          <button id="logout-btn" onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      </div>
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

    </div>
  );
}

export default NavBar;
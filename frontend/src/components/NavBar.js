import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./NavBar.css";
function NavBar() {
  const navigate = useNavigate();
  const user =JSON.parse(localStorage.getItem("user") || "{}");//5dhina user eli 3amel login
  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:8000/api/logout",{},
        {
          headers: {Authorization:`Bearer ${localStorage.getItem("token")}`},
        }
      );
    } catch (err) {
      console.error("Logout error:", err);
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };
  return (
    <div className="navbar">
      <div className="navbar-left">
        <span className="logo-text">
          Notes App
        </span>
      </div>
      <div className="navbar-right">
        <span>
          👤 {user?.name}
        </span>
        <button id="logout-btn" onClick={handleLogout}>
          Déconnexion
        </button>
      </div>
    </div>
  );
}
export default NavBar;
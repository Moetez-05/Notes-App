import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({name: "",email: "",password: "" });
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const showToast=(message, type) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
      navigate("/notes");
    }, 1000); //apres 1 s
  };
  const handleSubmit=async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data }=await axios.post("http://localhost:8000/api/register", form);
      localStorage.setItem("token", data.token);
      showToast("Inscription réussie ! Bienvenue 🎉", "success");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription.");
    }
  };
  return (
    <div className="login-container">
      <div className="login-card">
        <div className="Login">
          <h1>Inscription</h1>
          {error && <div className="error-msg">{error}</div>}
          <form onSubmit={handleSubmit}>
            {[
              { label: "Nom :", name: "name", type: "text", placeholder: "Votre nom" },
              { label: "Email :", name: "email", type: "email", placeholder: "votre@email.com" },
              { label: "Mot de passe :", name: "password", type: "password", placeholder: "Min. 8 caractères" },
            ].map(({ label, name, type, placeholder }) => (
              <div className="form-group" key={name}>
                <label>{label}</label>
                <input type={type} name={name} placeholder={placeholder}
                  value={form[name]} onChange={handleChange} required />
              </div>
            ))}
            <div className="form-buttons">
              <button type="submit">S'inscrire</button>
              <button type="reset">Annuler</button>
            </div>
          </form>
          <h3>Déjà un compte ? <Link to="/login">Se connecter</Link></h3>
        </div>
        <div className="separator"></div>
        <div className="login-media">
          <h1>Notes App</h1>
          <img src="/p1.png" alt="error" />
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

export default Register;
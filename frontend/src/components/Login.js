import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const login = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await axios.post(
        "http://localhost:8000/api/login",
        form
      );
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/notes");
    } catch (error) {
      setError("Email ou mot de passe incorrect.");
    }
  };
  return (
    <div className="login-container">
      <div className="login-card">
        <div className="Login">
          <h1>Connexion</h1>
          {error && <div className="error-msg">{error}</div>}
          <form onSubmit={login}>
            <div className="form-group">
              <label>Email :</label>
              <input type="email"name="email"placeholder="nom@gmail.com"value={form.email}onChange={handleChange}required/>
            </div>
            <div className="form-group">
              <label>Mot de passe :</label>
              <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange}required/>
            </div>
            <div className="form-buttons">
              <button type="submit">Se connecter</button>
              <button type="button" onClick={() => setForm({ email: "", password: "" })}>
                Annuler
              </button>
            </div>
          </form>
          <h3>
            Pas encore de compte ?<Link to="/register"> S'inscrire</Link>
          </h3>
        </div>
        <div className="separator"></div>
        <div className="login-media">
          <h1>Notes App</h1>
          <img src="/p1.png" alt="illustration" />
        </div>
      </div>
    </div>
  );
}
export default Login;

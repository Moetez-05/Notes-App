import { useEffect, useState } from "react";
import axios from "axios";
import "./NoteForm.css";
function NoteForm({ noteToEdit, onSave, onCancel }) {
  const [form,setForm]=useState({title: "",content: "",priority: "Moyenne"});
  const [error,setError]=useState("");
  useEffect(()=>{
    if (noteToEdit) {
      const { title, content = "", priority } = noteToEdit;
      setForm({title,content,priority});
    }
  }, [noteToEdit]);
  const handleChange = (e) => {
    setForm({...form,[e.target.name]: e.target.value});
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Le titre est obligatoire.");
      return;
    }
    setError("");
    const headers = {Authorization: `Bearer ${localStorage.getItem("token")}`};
    try {
      if (noteToEdit) {
        await axios.put(`http://localhost:8000/api/notes/${noteToEdit.id}`,form,{ headers });
      }
       else {
        await axios.post("http://localhost:8000/api/notes", form,{ headers });
      }
      onSave(noteToEdit ? "modifiée" : "ajoutée");

    } catch (err) {
      setError(err.response?.data?.message ||"Erreur lors de la sauvegarde."
      );
    }
  };
  return (
    <div className="modal-overlay">
      <div className="note-form-modal">
        <h2>
          {noteToEdit ? "Modifier la note" : "Nouvelle note"}
        </h2>
        <button className="close-btn" onClick={onCancel}>
          x
        </button>
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Titre *</label>
            <input type="text"name="title"placeholder="Titre (max 100 caractères)" value={form.title} onChange={handleChange}maxLength={100}required
            />
          </div>
          <div className="form-group">
            <label>Contenu</label>
            <textarea name="content" placeholder="Contenu (optionnel)" value={form.content}onChange={handleChange}rows={5}/>
          </div>
          <div className="form-group">
            <label>Priorité</label>
            <select name="priority" value={form.priority} onChange={handleChange}>
              <option value="Basse">🟢 Basse</option>
              <option value="Moyenne">🟠 Moyenne</option>
              <option value="Haute">🔴 Haute</option>
            </select>
          </div>
          <div className="editor-buttons">
            <button type="submit" className="editor-btn save">
              {noteToEdit ? "Modifier" : "Ajouter"}
            </button>
            <button type="button"className="editor-btn cancel" onClick={onCancel}>
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoteForm;
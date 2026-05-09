import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import NavBar from "./NavBar";
import NoteList from "./NoteList";
import NoteForm from "./NoteForm";
import "./Notes.css";
const API = "http://localhost:8000/api/notes";
function Notes() {
  const location = useLocation();
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false); 
  const [noteToEdit, setNoteToEdit] = useState(null);
  const [toast, setToast] = useState(null); 
  const [filterPrio, setFilterPrio] = useState("Toutes");
  //useCallback sert à mémoriser une fonction pour éviter qu’elle soit recréée à chaque rendu.
  const showToast = useCallback((message, type) => {
    setToast({ message, type });
    setTimeout(() => {setToast(null); }, 3000);

  }, []);
  const fetchNotes = useCallback(async () => {
    const headers = {Authorization: `Bearer ${localStorage.getItem("token")}`};
    try {
      const { data } = await axios.get(API, { headers });
      setNotes(data);
    } catch {
      showToast("Erreur lors du chargement des notes.", "error");
    }
  }, [showToast]);
  //ki tetcharja l page
  useEffect(() => {
    fetchNotes();
  }, [fetchNotes,location.state,navigate,showToast]);
  //  ouvrir formulaire pour modifier
  const handleEdit=(note)=>{
    setNoteToEdit(note);
    setShowForm(true);
  };
  const handleSave=(action)=>{
    setShowForm(false);
    setNoteToEdit(null);
    fetchNotes()

    showToast(`Note ${action} avec succès !`, "success");
  };
  const handleDelete = async (note) => {
    const headers = {Authorization: `Bearer ${localStorage.getItem("token")}`};
    try {
      await axios.delete(`${API}/${note.id}`, { headers });
      fetchNotes();
      showToast("Note supprimée avec succès !", "success");
    } catch {
      showToast("Erreur lors de la suppression.", "error");
    }
  };
  const filteredNotes =filterPrio === "Toutes"? notes: notes.filter((n) => n.priority===filterPrio);
  return (
    <div>
    <NavBar />
    <div className="notes-toolbar">
      <h2>
        Mes Notes
        <span className="note-count">
          {filteredNotes.length}
        </span>
      </h2>
      <div className="toolbar-actions">
        <select className="filter-select" value={filterPrio} onChange={(e) => setFilterPrio(e.target.value)}>
          <option value="Toutes">📝 Toutes</option>
          <option value="Basse">🟢 Basse</option>
          <option value="Moyenne">🟠 Moyenne</option>
          <option value="Haute">🔴 Haute</option>
        </select>
        <button className="btn-new-note"onClick={() => {setNoteToEdit(null);setShowForm(true);}}>
          Nouvelle note
          ➕
        </button>
      </div>
    </div>
      <NoteList notes={filteredNotes} onEdit={handleEdit} onDelete={handleDelete}/>
      {showForm && (<NoteForm noteToEdit={noteToEdit}  onSave={handleSave}onCancel={() => {setShowForm(false); setNoteToEdit(null);}}/>)}
      {toast && (<div className={`toast ${toast.type}`}>{toast.message}
    </div>
      )}

    </div>
  );
}

export default Notes;
import { useState } from "react";
import "./NoteItem.css";
const PRIORITY_COLORS = {
  Basse: { bg: "#dcfce7", color: "#16a34a", label: "🟢 Basse" },
  Moyenne: { bg: "#fef9c3", color: "#ca8a04", label: "🟠 Moyenne" },
  Haute: { bg: "#fee2e2", color: "#dc2626", label: "🔴 Haute" },
};
//ta5ou note w function on delete w function on edit
function NoteItem({ note, onEdit, onDelete }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const p = PRIORITY_COLORS[note.priority] ?? PRIORITY_COLORS.Moyenne;
  const date = new Date(note.created_at).toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Tunis", 
  });
  return (
    <div className="note-card">
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <span className="priority-badge" style={{ background: p.bg, color: p.color }}>
          {p.label}
        </span>
      </div>
      {note.content && <p className="note-content">{note.content}</p>}
      <div className="note-footer">
        <span className="note-date">📅 {date}</span>
        <div className="note-actions">
          <button className="btn-edit" onClick={()=>onEdit(note)}>
             Modifier
          </button>
          <button className="btn-delete" onClick={()=>setShowConfirm(true)}>
             Supprimer
          </button>
        </div>
      </div>
      {showConfirm && (
        <div className="inline-confirm">
          <span>Supprimer cette note ?</span>
          <div className="inline-confirm-actions">
            <button className="btn-cancel" onClick={() => setShowConfirm(false)}>Non</button>
            <button className="btn-confirm" onClick={() => { onDelete(note); setShowConfirm(false); }}>Oui</button>
          </div>
        </div>
      )}
    </div>
  );
}
export default NoteItem;
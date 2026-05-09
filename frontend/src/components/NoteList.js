import NoteItem from "./NoteItem";
import "./NoteList.css";
//chta5ou notes w function on edit w function on delete 
function NoteList({ notes, onEdit, onDelete }) {
  if (!notes.length) return (
    <div className="empty-state">
      <p>📝 Aucune note pour l'instant.</p>
      <span>Cliquez sur "Nouvelle note" pour commencer !</span>
    </div>
  );
  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
export default NoteList;
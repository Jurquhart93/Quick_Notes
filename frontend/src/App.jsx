import { useState, useEffect } from 'react'
import Note from './components/Note';
import NoteForm from './components/NoteForm';
import './index.css'

function App() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await fetch("http://127.0.0.1:5000/notes");
    const data = await res.json();
    setNotes(data.notes);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <section className="section">
      <NoteForm onNoteCreated={fetchNotes} />
      <Note notes={notes} />
    </section>
  );
}

export default App

import React, { useState, useEffect } from "react";
import AddNote from "./Components/AddNote";
import NoteList from "./Components/NoteList";
import NoteItem from "./Components/NoteItem";

export default function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("notes");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (text, title) => {
    const newNote = {
      id: Date.now(),
      title: title || "Untitled",
      text,
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const updateNote = (id, updates) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updates } : n))
    );
  };

  const clearAll = () => setNotes([]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold text-slate-800">Notes</h1>
          <p className="text-sm text-slate-500">
            React + Vite + Hooks + Tailwind
          </p>
        </header>

        <AddNote onAdd={addNote} />

        <div className="flex justify-between items-center mt-6 mb-2">
          <h2 className="text-lg font-medium text-slate-700">Your notes</h2>
          <button
            onClick={clearAll}
            className="text-sm px-3 py-1 rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-100"
          >
            Clear all
          </button>
        </div>

        <NoteList notes={notes} onDelete={deleteNote} onUpdate={updateNote} />
      </div>
    </div>
  );
}

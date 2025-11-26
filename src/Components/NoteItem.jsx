import React, { useState } from "react";

export default function NoteItem({ note, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(note.text);
  const [title, setTitle] = useState(note.title);

  const save = () => {
    if (!text.trim()) return;
    onUpdate(note.id, { text: text.trim(), title: title || "Untitled" });
    setEditing(false);
  };

  return (
    <article className="bg-white p-4 rounded-lg shadow-sm border flex flex-col">
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1">
          {editing ? (
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full mb-2 px-2 py-1 border rounded-md text-sm"
            />
          ) : (
            <h3 className="text-sm font-semibold text-slate-800">
              {note.title}
            </h3>
          )}

          {editing ? (
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              className="w-full px-2 py-1 border rounded-md text-sm"
            />
          ) : (
            <p className="text-sm text-slate-600 whitespace-pre-wrap">
              {note.text}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 flex justify-between items-center">
        <small className="text-xs text-slate-400">
          {new Date(note.createdAt).toLocaleString()}
        </small>

        <div className="flex gap-2">
          {editing ? (
            <>
              <button
                onClick={save}
                className="text-xs px-2 py-1 rounded-md bg-green-50 text-green-700 border"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setEditing(false);
                  setText(note.text);
                  setTitle(note.title);
                }}
                className="text-xs px-2 py-1 rounded-md bg-gray-50 text-gray-700 border"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setEditing(true)}
                className="text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-700 border"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(note.id)}
                className="text-xs px-2 py-1 rounded-md bg-red-50 text-red-700 border"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

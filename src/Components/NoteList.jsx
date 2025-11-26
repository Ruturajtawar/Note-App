import React from 'react'
import NoteItem from './NoteItem'

export default function NoteList({ notes, onDelete, onUpdate }) {
  if (!notes.length)
    return (
      <p className="text-sm text-slate-500">No notes yet — add one above.</p>
    )

  return (
    <div className="grid gap-4 mt-3 sm:grid-cols-2">
      {notes.map(note => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  )
}

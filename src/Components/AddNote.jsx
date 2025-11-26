import React, { useState } from 'react'

export default function AddNote({ onAdd }) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return

    onAdd(text.trim(), title.trim())
    setText('')
    setTitle('')
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded-lg shadow-sm border">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title (optional)"
        className="w-full mb-2 px-3 py-2 border rounded-md text-sm outline-none focus:ring-2 focus:ring-sky-200"
      />

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        rows={4}
        placeholder="Write a note..."
        className="w-full px-3 py-2 border rounded-md resize-none text-sm outline-none focus:ring-2 focus:ring-sky-200"
      />

      <div className="mt-3 flex justify-end">
        <button
          type="submit"
          className="px-4 py-2 bg-sky-600 text-white rounded-md shadow-sm hover:bg-sky-700"
        >
          Add
        </button>
      </div>
    </form>
  )
}

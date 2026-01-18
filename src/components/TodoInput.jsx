import { useState } from 'react'

function TodoInput({ add }) {
  const [value, setValue] = useState('')

  const keypress = (event) => {
    if (event.key !== 'Enter') return
    if (!value.trim()) return

    add(value)
    setValue('')
  }

  return (
    <input
      type="text"
      className="todo__input"
      placeholder="Type your task..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={keypress}
    />
  )
}

export default TodoInput

import { useState } from 'react';
import TodoDeleteButton from './TodoDel';

function TodoItem({ item, onDone, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(item.text);

  const save = () => {
    if (!value.trim()) {
      setValue(item.text); // вернуть старый текст, если пусто
      setEditing(false);
      return;
    }
    onEdit(item.id, value);
    setEditing(false);
  };

  return (
    <li
      className={`todo__item ${item.isDone ? 'done' : ''}`}
      onClick={() => {if (!editing) onDone(item.id);}}
    >
      <input type="checkbox" checked={item.isDone} readOnly />

      {editing ? (
        <input
          value={value}
          autoFocus
          onChange={(e) => setValue(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => e.key === 'Enter' && save()}
        />
      ) : (
        <span onDoubleClick={(e) => {
            e.stopPropagation(); 
            setEditing(true);
        }}>
          {item.text}
        </span>
      )}

      <TodoDeleteButton onDelete={() => onDelete(item.id)} />
    </li>
  );
}

export default TodoItem;
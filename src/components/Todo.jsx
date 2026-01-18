import React, { useState, useEffect } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';

const STORAGE_KEY = 'todo-list';

function Todo() {
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, text: 'Сходить в магазин', isDone: false },
          { id: 2, text: 'Заправить авто', isDone: false },
          { id: 3, text: 'Починить телефон', isDone: false },
          { id: 4, text: 'Позвонить другу', isDone: false },
        ];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }, [list]);

  const add = (text) => {
    const newItem = { id: Date.now(), text, isDone: false };
    setList(prev => [...prev, newItem]);
  };

  const done = (id) => {
    setList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, isDone: !item.isDone } : item
      )
    );
  };

  const deleteItem = (id) => {
    setList(prev => prev.filter(item => item.id !== id));
  };

  const editItem = (id, text) => {
    setList(prev =>
      prev.map(item => (item.id === id ? { ...item, text } : item))
    );
  };

  return (
    <div className="todo">
      <h2 className="todo__title">ToDo List</h2>
      <TodoInput add={add} />
      <TodoList
        list={list}
        onDone={done}
        onDelete={deleteItem}
        onEdit={editItem}
      />
    </div>
  );
}

export default Todo;

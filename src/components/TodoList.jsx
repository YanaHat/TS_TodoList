import TodoItem from './TodoItem';

function TodoList({ list, onDone, onDelete, onEdit }) {
  return (
    <ul className="todo__list">
      {list.map(item => (
        <TodoItem
          key={item.id}
          item={item}
          onDone={onDone}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;